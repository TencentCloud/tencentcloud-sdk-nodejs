
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.csip.v20221121.Client({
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
describe("csip.v20221121.test.js", function () {

it("csip.v20221121.DescribeDspmAssetSecurityAnalyseStatus", async function () {
    try {
       const data = await client.DescribeDspmAssetSecurityAnalyseStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateEdrAlertExportJob", async function () {
    try {
       const data = await client.CreateEdrAlertExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosSourceIp", async function () {
    try {
       const data = await client.DescribeCosSourceIp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDbAssetInfo", async function () {
    try {
       const data = await client.DescribeDbAssetInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyDistributionStatistics", async function () {
    try {
       const data = await client.DescribeDspmIdentifyDistributionStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeComplianceStandardTermTree", async function () {
    try {
       const data = await client.DescribeComplianceStandardTermTree({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyShareUserCSPM", async function () {
    try {
       const data = await client.ModifyShareUserCSPM({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageLayerList", async function () {
    try {
       const data = await client.DescribeLocalImageLayerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAlarmList", async function () {
    try {
       const data = await client.DescribeCosAlarmList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBanMode", async function () {
    try {
       const data = await client.DescribeBanMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCosRiskScanTask", async function () {
    try {
       const data = await client.CreateCosRiskScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyUserList", async function () {
    try {
       const data = await client.DescribeAccessKeyUserList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisStorageLanguage", async function () {
    try {
       const data = await client.ModifyLogAnalysisStorageLanguage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxAutoHookSwitch", async function () {
    try {
       const data = await client.ModifySandboxAutoHookSwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveInfoList", async function () {
    try {
       const data = await client.DescribeImageSensitiveInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxLLMAuditRule", async function () {
    try {
       const data = await client.ModifySandboxLLMAuditRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNFSScanHost", async function () {
    try {
       const data = await client.ModifyNFSScanHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostVulOverview", async function () {
    try {
       const data = await client.DescribeHostVulOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmApproveHistory", async function () {
    try {
       const data = await client.DescribeDspmApproveHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCSIPLicenseUnBinds", async function () {
    try {
       const data = await client.ModifyCSIPLicenseUnBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageVirusWhitelist", async function () {
    try {
       const data = await client.BatchModifyImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopVulScanTask", async function () {
    try {
       const data = await client.StopVulScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisKafkaDeliveryDetail", async function () {
    try {
       const data = await client.ModifyLogAnalysisKafkaDeliveryDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryNamespaceList", async function () {
    try {
       const data = await client.DescribeImageRegistryNamespaceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVULRiskDetail", async function () {
    try {
       const data = await client.DescribeVULRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteEdrLogCollectPaths", async function () {
    try {
       const data = await client.DeleteEdrLogCollectPaths({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMultiCloudAssetCount", async function () {
    try {
       const data = await client.DescribeMultiCloudAssetCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCosObjectScanTask", async function () {
    try {
       const data = await client.CreateCosObjectScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskItemList", async function () {
    try {
       const data = await client.DescribeRiskItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAgentRunModePolicy", async function () {
    try {
       const data = await client.DescribeAgentRunModePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEnableShareSecurityLake", async function () {
    try {
       const data = await client.ModifyEnableShareSecurityLake({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.BatchModifyImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginWhiteCustomListEDR", async function () {
    try {
       const data = await client.DescribeLoginWhiteCustomListEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNotifyAgentOfflineDuration", async function () {
    try {
       const data = await client.DescribeNotifyAgentOfflineDuration({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteWebhookPolicies", async function () {
    try {
       const data = await client.DeleteWebhookPolicies({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyRule", async function () {
    try {
       const data = await client.ModifyDspmIdentifyRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyMachinesLoginType", async function () {
    try {
       const data = await client.ModifyMachinesLoginType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCloudFunctionExportJob", async function () {
    try {
       const data = await client.CreateCloudFunctionExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertInfo", async function () {
    try {
       const data = await client.DescribeEdrAlertInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBruteAttackRules", async function () {
    try {
       const data = await client.DescribeBruteAttackRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisKafkaTopics", async function () {
    try {
       const data = await client.DescribeLogAnalysisKafkaTopics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSecurityScoreOverview", async function () {
    try {
       const data = await client.DescribeSecurityScoreOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.DeleteLocalImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssetOverview", async function () {
    try {
       const data = await client.DescribeLocalImageAssetOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScanTaskList", async function () {
    try {
       const data = await client.DescribeScanTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyWebhookPolicyStatus", async function () {
    try {
       const data = await client.ModifyWebhookPolicyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmRiskStrategyGroup", async function () {
    try {
       const data = await client.DescribeDspmRiskStrategyGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmUserCkafkaInstanceList", async function () {
    try {
       const data = await client.DescribeDspmUserCkafkaInstanceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetFieldSamples", async function () {
    try {
       const data = await client.DescribeDspmAssetFieldSamples({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmExportTask", async function () {
    try {
       const data = await client.DescribeDspmExportTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageScanTask", async function () {
    try {
       const data = await client.CreateLocalImageScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetLastSyncTime", async function () {
    try {
       const data = await client.DescribeAssetLastSyncTime({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateClusterNodeListExportJob", async function () {
    try {
       const data = await client.CreateClusterNodeListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageTimedScanTaskConfig", async function () {
    try {
       const data = await client.CreateLocalImageTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxFileRuleStatus", async function () {
    try {
       const data = await client.ModifySandboxFileRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulRisksExportJob", async function () {
    try {
       const data = await client.CreateVulRisksExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveFileDetail", async function () {
    try {
       const data = await client.DescribeImageSensitiveFileDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StartOrModifyPreventUninstall", async function () {
    try {
       const data = await client.StartOrModifyPreventUninstall({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRegistryOverview", async function () {
    try {
       const data = await client.DescribeRegistryOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCspmShardConfig", async function () {
    try {
       const data = await client.DescribeCspmShardConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetDatabaseList", async function () {
    try {
       const data = await client.DescribeDspmAssetDatabaseList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopBaselineScanTask", async function () {
    try {
       const data = await client.StopBaselineScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSCFNamespaceList", async function () {
    try {
       const data = await client.DescribeSCFNamespaceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageVirusList", async function () {
    try {
       const data = await client.DescribeLocalImageVirusList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySecurityScoreRule", async function () {
    try {
       const data = await client.ModifySecurityScoreRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEdrExcludeNetworkSegments", async function () {
    try {
       const data = await client.ModifyEdrExcludeNetworkSegments({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyComplianceGroup", async function () {
    try {
       const data = await client.CreateDspmIdentifyComplianceGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmRiskTendency", async function () {
    try {
       const data = await client.DescribeDspmRiskTendency({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPScanIpInfo", async function () {
    try {
       const data = await client.DescribeCWPScanIpInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCosPolicy", async function () {
    try {
       const data = await client.CreateCosPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageVirusWhitelist", async function () {
    try {
       const data = await client.DeleteImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAgentRunPolicy", async function () {
    try {
       const data = await client.DescribeAgentRunPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposureTrend", async function () {
    try {
       const data = await client.DescribeExposureTrend({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLoginWhiteLearnEDR", async function () {
    try {
       const data = await client.DeleteLoginWhiteLearnEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageBuildRiskList", async function () {
    try {
       const data = await client.DescribeLocalImageBuildRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyLocalImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.BatchModifyLocalImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetDatabases", async function () {
    try {
       const data = await client.DescribeDspmAssetDatabases({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAlarmRiskStatus", async function () {
    try {
       const data = await client.ModifyAlarmRiskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateClusterContainerListExportJob", async function () {
    try {
       const data = await client.CreateClusterContainerListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentCredentialList", async function () {
    try {
       const data = await client.DescribeAIAgentCredentialList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxAlertStatus", async function () {
    try {
       const data = await client.ModifySandboxAlertStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyWebhookPolicy", async function () {
    try {
       const data = await client.ModifyWebhookPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixTaskList", async function () {
    try {
       const data = await client.DescribeVulFixTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisAccessAutoSyncConfig", async function () {
    try {
       const data = await client.DescribeLogAnalysisAccessAutoSyncConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserAKInfoList", async function () {
    try {
       const data = await client.DescribeUserAKInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLoginWhiteRecord", async function () {
    try {
       const data = await client.ModifyLoginWhiteRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulFixedExportJob", async function () {
    try {
       const data = await client.CreateVulFixedExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVoucherEligibility", async function () {
    try {
       const data = await client.DescribeVoucherEligibility({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyRule", async function () {
    try {
       const data = await client.DeleteDspmIdentifyRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNFSScanConf", async function () {
    try {
       const data = await client.DescribeNFSScanConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCustomRiskRuleDetail", async function () {
    try {
       const data = await client.DescribeCustomRiskRuleDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanTaskList", async function () {
    try {
       const data = await client.DescribeSkillScanTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageVulSummaryListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageVulSummaryListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyClusterAuditLogStatus", async function () {
    try {
       const data = await client.ModifyClusterAuditLogStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SyncImageRegistry", async function () {
    try {
       const data = await client.SyncImageRegistry({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetLoginCredential", async function () {
    try {
       const data = await client.DescribeDspmAssetLoginCredential({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifySettingAk", async function () {
    try {
       const data = await client.ModifyNotifySettingAk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBruteAttackConfigEDR", async function () {
    try {
       const data = await client.DescribeBruteAttackConfigEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIScheduleList", async function () {
    try {
       const data = await client.DescribeAIScheduleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAgentSecurityConfig", async function () {
    try {
       const data = await client.DescribeAgentSecurityConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRiskRuleParams", async function () {
    try {
       const data = await client.ModifyRiskRuleParams({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SyncDspmAssets", async function () {
    try {
       const data = await client.SyncDspmAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAccessPermission", async function () {
    try {
       const data = await client.DescribeCosAccessPermission({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLoginWhiteList", async function () {
    try {
       const data = await client.DeleteLoginWhiteList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageSensitiveWhitelist", async function () {
    try {
       const data = await client.BatchModifyImageSensitiveWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterAssetViewPortRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterAssetViewPortRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCLSLogListV3", async function () {
    try {
       const data = await client.DescribeCLSLogListV3({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposures", async function () {
    try {
       const data = await client.DescribeExposures({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageVulWhitelist", async function () {
    try {
       const data = await client.DescribeLocalImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEDRRuleStatus", async function () {
    try {
       const data = await client.ModifyEDRRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmAccessExportJob", async function () {
    try {
       const data = await client.CreateDspmAccessExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UpdateAccessKeyRemark", async function () {
    try {
       const data = await client.UpdateAccessKeyRemark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryTimedScanTaskConfig", async function () {
    try {
       const data = await client.DescribeImageRegistryTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertSummary", async function () {
    try {
       const data = await client.DescribeEdrAlertSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineSubTaskList", async function () {
    try {
       const data = await client.DescribeBaselineSubTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateExposuresExportJob", async function () {
    try {
       const data = await client.CreateExposuresExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmResource", async function () {
    try {
       const data = await client.DescribeDspmResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselineSyncConf", async function () {
    try {
       const data = await client.ModifyBaselineSyncConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisStorageLanguage", async function () {
    try {
       const data = await client.DescribeLogAnalysisStorageLanguage({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUebaRule", async function () {
    try {
       const data = await client.DescribeUebaRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageVulWhitelist", async function () {
    try {
       const data = await client.DeleteImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAssetCoreAttribute", async function () {
    try {
       const data = await client.ModifyAssetCoreAttribute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageCICDAccessToken", async function () {
    try {
       const data = await client.DeleteImageCICDAccessToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageVulWhitelist", async function () {
    try {
       const data = await client.BatchModifyImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageVirusWhitelist", async function () {
    try {
       const data = await client.DeleteLocalImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmWhitelistStrategy", async function () {
    try {
       const data = await client.DescribeDspmWhitelistStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposeRules", async function () {
    try {
       const data = await client.DescribeExposeRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCustomAssetTagCount", async function () {
    try {
       const data = await client.DescribeCustomAssetTagCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSourceIPDetail", async function () {
    try {
       const data = await client.DescribeSourceIPDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePortScanTaskCount", async function () {
    try {
       const data = await client.DescribePortScanTaskCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNatRules", async function () {
    try {
       const data = await client.DescribeNatRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyLevelGroupList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyLevelGroupList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskDetailList", async function () {
    try {
       const data = await client.DescribeRiskDetailList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssetDetail", async function () {
    try {
       const data = await client.DescribeLocalImageAssetDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyProtectionSetting", async function () {
    try {
       const data = await client.ModifyProtectionSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopImageRegistryScanTask", async function () {
    try {
       const data = await client.StopImageRegistryScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySkillScanAlertStatus", async function () {
    try {
       const data = await client.ModifySkillScanAlertStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCosMarkInfo", async function () {
    try {
       const data = await client.ModifyCosMarkInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAssetFilterView", async function () {
    try {
       const data = await client.ModifyAssetFilterView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmWhitelistStrategy", async function () {
    try {
       const data = await client.ModifyDspmWhitelistStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyLevelGroup", async function () {
    try {
       const data = await client.ModifyDspmIdentifyLevelGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AddDspmAssetManager", async function () {
    try {
       const data = await client.AddDspmAssetManager({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDisableShareSecurityLake", async function () {
    try {
       const data = await client.ModifyDisableShareSecurityLake({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateScanStatisticExportJob", async function () {
    try {
       const data = await client.CreateScanStatisticExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerList", async function () {
    try {
       const data = await client.DescribeClusterContainerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageScanTask", async function () {
    try {
       const data = await client.DeleteLocalImageScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AddImageRegistry", async function () {
    try {
       const data = await client.AddImageRegistry({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyLocalImageVulWhitelist", async function () {
    try {
       const data = await client.BatchModifyLocalImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterSuperNodeInfo", async function () {
    try {
       const data = await client.DescribeClusterSuperNodeInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentSkillList", async function () {
    try {
       const data = await client.DescribeAIAgentSkillList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCloudAssets", async function () {
    try {
       const data = await client.DescribeCloudAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineOverview", async function () {
    try {
       const data = await client.DescribeBaselineOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRiskCenterRiskStatus", async function () {
    try {
       const data = await client.ModifyRiskCenterRiskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAccessTopologyAssets", async function () {
    try {
       const data = await client.DescribeDspmAccessTopologyAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UpdateAccessKeyAlarmStatus", async function () {
    try {
       const data = await client.UpdateAccessKeyAlarmStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRiskLoginDetectConfigEDR", async function () {
    try {
       const data = await client.ModifyRiskLoginDetectConfigEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetBaselineRiskExportJob", async function () {
    try {
       const data = await client.CreateAssetBaselineRiskExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.EnableAISchedule", async function () {
    try {
       const data = await client.EnableAISchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulScanTaskDetail", async function () {
    try {
       const data = await client.DescribeVulScanTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UninstallKeySandboxSkill", async function () {
    try {
       const data = await client.UninstallKeySandboxSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNetAttackSetting", async function () {
    try {
       const data = await client.ModifyNetAttackSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselinePolicyNameExistAppidList", async function () {
    try {
       const data = await client.DescribeBaselinePolicyNameExistAppidList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAccessPermissions", async function () {
    try {
       const data = await client.DescribeCosAccessPermissions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTCRInstanceList", async function () {
    try {
       const data = await client.DescribeTCRInstanceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssetComponentList", async function () {
    try {
       const data = await client.DescribeLocalImageAssetComponentList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterAssets", async function () {
    try {
       const data = await client.DescribeClusterAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetLogDeliverySwitch", async function () {
    try {
       const data = await client.ModifyDspmAssetLogDeliverySwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.DescribeLocalImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeShareQuotaInfo", async function () {
    try {
       const data = await client.DescribeShareQuotaInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryList", async function () {
    try {
       const data = await client.DescribeImageRegistryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSecurityGroupPolicy", async function () {
    try {
       const data = await client.DescribeSecurityGroupPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosBucketRisk", async function () {
    try {
       const data = await client.DescribeCosBucketRisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetAccountPresetPrivileges", async function () {
    try {
       const data = await client.DescribeDspmAssetAccountPresetPrivileges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEDRRuleList", async function () {
    try {
       const data = await client.DescribeEDRRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateSandboxFileRule", async function () {
    try {
       const data = await client.CreateSandboxFileRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageSensitiveFileListExportJob", async function () {
    try {
       const data = await client.CreateImageSensitiveFileListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePreventUninstallGlobalConf", async function () {
    try {
       const data = await client.DescribePreventUninstallGlobalConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateClusterNamespaceListExportJob", async function () {
    try {
       const data = await client.CreateClusterNamespaceListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerAppList", async function () {
    try {
       const data = await client.DescribeClusterContainerAppList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVULList", async function () {
    try {
       const data = await client.DescribeVULList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyLevelItem", async function () {
    try {
       const data = await client.ModifyDspmIdentifyLevelItem({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePublicCloudAssets", async function () {
    try {
       const data = await client.DescribePublicCloudAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineCoreModules", async function () {
    try {
       const data = await client.DescribeCWPMachineCoreModules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCFGRiskReportStatistics", async function () {
    try {
       const data = await client.DescribeCFGRiskReportStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDynamicAssets", async function () {
    try {
       const data = await client.DescribeDynamicAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateSandboxACLRule", async function () {
    try {
       const data = await client.CreateSandboxACLRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageRegistryTimedScanTaskConfig", async function () {
    try {
       const data = await client.DeleteImageRegistryTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClbListenerList", async function () {
    try {
       const data = await client.DescribeClbListenerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageVirusListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageVirusListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmWhitelistStrategy", async function () {
    try {
       const data = await client.CreateDspmWhitelistStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssociatedHostListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssociatedHostListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateRiskDetailExportJob", async function () {
    try {
       const data = await client.CreateRiskDetailExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulScanPeriodic", async function () {
    try {
       const data = await client.DescribeVulScanPeriodic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIpInvokeRecordDetail", async function () {
    try {
       const data = await client.DescribeIpInvokeRecordDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifySetting", async function () {
    try {
       const data = await client.ModifyNotifySetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssociatedContainerList", async function () {
    try {
       const data = await client.DescribeLocalImageAssociatedContainerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetRiskList", async function () {
    try {
       const data = await client.DescribeAssetRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetComponentRelatedImageList", async function () {
    try {
       const data = await client.DescribeAssetComponentRelatedImageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisCLSDeliveryConfig", async function () {
    try {
       const data = await client.ModifyLogAnalysisCLSDeliveryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosRiskEvidence", async function () {
    try {
       const data = await client.DescribeCosRiskEvidence({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AccessAIAnalysisSMTP", async function () {
    try {
       const data = await client.AccessAIAnalysisSMTP({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePolicyHitData", async function () {
    try {
       const data = await client.DescribePolicyHitData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmCkafkaSave", async function () {
    try {
       const data = await client.ModifyDspmCkafkaSave({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePortDetectList", async function () {
    try {
       const data = await client.DescribePortDetectList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVirusWhitelistDetail", async function () {
    try {
       const data = await client.DescribeImageVirusWhitelistDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSubUserInfo", async function () {
    try {
       const data = await client.DescribeSubUserInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterAssetViewVULRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterAssetViewVULRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageLayerList", async function () {
    try {
       const data = await client.DescribeImageLayerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmPayInfo", async function () {
    try {
       const data = await client.DescribeDspmPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCspmShardConfig", async function () {
    try {
       const data = await client.ModifyCspmShardConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineMainTaskItemList", async function () {
    try {
       const data = await client.DescribeBaselineMainTaskItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxLLMAuditAlertList", async function () {
    try {
       const data = await client.DescribeSandboxLLMAuditAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRiskScanCronConfig", async function () {
    try {
       const data = await client.ModifyRiskScanCronConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterPortViewPortRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterPortViewPortRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmAuditFilterStrategy", async function () {
    try {
       const data = await client.DeleteDspmAuditFilterStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSPMPayInfo", async function () {
    try {
       const data = await client.DescribeCSPMPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmPersonalIdentify", async function () {
    try {
       const data = await client.CreateDspmPersonalIdentify({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAccessTopologyAccounts", async function () {
    try {
       const data = await client.DescribeDspmAccessTopologyAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageTimedScanTaskConfig", async function () {
    try {
       const data = await client.DeleteLocalImageTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetSyncTask", async function () {
    try {
       const data = await client.CreateAssetSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSecurityGroupBindCVMs", async function () {
    try {
       const data = await client.DescribeSecurityGroupBindCVMs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerWebServiceList", async function () {
    try {
       const data = await client.DescribeClusterContainerWebServiceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachines", async function () {
    try {
       const data = await client.DescribeCWPMachines({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAISchedule", async function () {
    try {
       const data = await client.ModifyAISchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSecurityScoreRule", async function () {
    try {
       const data = await client.DescribeSecurityScoreRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyShareUserDspm", async function () {
    try {
       const data = await client.ModifyShareUserDspm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAsset", async function () {
    try {
       const data = await client.DescribeCosAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDomainAndIp", async function () {
    try {
       const data = await client.DeleteDomainAndIp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulRiskList", async function () {
    try {
       const data = await client.DescribeVulRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskRuleDetail", async function () {
    try {
       const data = await client.DescribeRiskRuleDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosObjectScanTask", async function () {
    try {
       const data = await client.DescribeCosObjectScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNICAssets", async function () {
    try {
       const data = await client.DescribeNICAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrMalwareFile", async function () {
    try {
       const data = await client.DescribeEdrMalwareFile({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDomainAssets", async function () {
    try {
       const data = await client.DescribeDomainAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageRegistryTimedScanTaskConfig", async function () {
    try {
       const data = await client.ModifyImageRegistryTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineDatabases", async function () {
    try {
       const data = await client.DescribeCWPMachineDatabases({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAgentRunModePolicy", async function () {
    try {
       const data = await client.ModifyAgentRunModePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteAISchedule", async function () {
    try {
       const data = await client.DeleteAISchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLighthouseFirewallRules", async function () {
    try {
       const data = await client.DescribeLighthouseFirewallRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopProcessDaemon", async function () {
    try {
       const data = await client.StopProcessDaemon({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageAssetListExportJob", async function () {
    try {
       const data = await client.CreateImageAssetListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyComplianceGroup", async function () {
    try {
       const data = await client.DeleteDspmIdentifyComplianceGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEdrAlertStatus", async function () {
    try {
       const data = await client.ModifyEdrAlertStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCLSRegions", async function () {
    try {
       const data = await client.DescribeCLSRegions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAgentRunMode", async function () {
    try {
       const data = await client.ModifyAgentRunMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNFSScanConf", async function () {
    try {
       const data = await client.ModifyNFSScanConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserNetScanInfoList", async function () {
    try {
       const data = await client.DescribeUserNetScanInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmBackupSetting", async function () {
    try {
       const data = await client.DescribeDspmBackupSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageComponentListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageComponentListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetProcessExportJob", async function () {
    try {
       const data = await client.CreateAssetProcessExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssociatedClusterList", async function () {
    try {
       const data = await client.DescribeLocalImageAssociatedClusterList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPExposePath", async function () {
    try {
       const data = await client.DescribeCWPExposePath({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AddVulWhitelist", async function () {
    try {
       const data = await client.AddVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterAssetSyncTaskStatus", async function () {
    try {
       const data = await client.DescribeClusterAssetSyncTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselinePolicyEnable", async function () {
    try {
       const data = await client.ModifyBaselinePolicyEnable({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifySettingAlert", async function () {
    try {
       const data = await client.ModifyNotifySettingAlert({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosIdentifyFileList", async function () {
    try {
       const data = await client.DescribeCosIdentifyFileList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateClusterAssetSyncTask", async function () {
    try {
       const data = await client.CreateClusterAssetSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetFilterViews", async function () {
    try {
       const data = await client.DescribeAssetFilterViews({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmAssetAccessTopologyExportJob", async function () {
    try {
       const data = await client.CreateDspmAssetAccessTopologyExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmResource", async function () {
    try {
       const data = await client.CreateDspmResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetComponentRelatedImageListExportJob", async function () {
    try {
       const data = await client.CreateAssetComponentRelatedImageListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CheckRisk", async function () {
    try {
       const data = await client.CheckRisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyLevelGroup", async function () {
    try {
       const data = await client.CreateDspmIdentifyLevelGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAgentConfigSetting", async function () {
    try {
       const data = await client.DescribeAgentConfigSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNotifyAssetConfig", async function () {
    try {
       const data = await client.DescribeNotifyAssetConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmCkafkaTopicList", async function () {
    try {
       const data = await client.DescribeDspmCkafkaTopicList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselinePolicyItemList", async function () {
    try {
       const data = await client.DescribeBaselinePolicyItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisStoreRegion", async function () {
    try {
       const data = await client.DescribeLogAnalysisStoreRegion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryTimedScanTaskPreview", async function () {
    try {
       const data = await client.DescribeImageRegistryTimedScanTaskPreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSearchBugInfo", async function () {
    try {
       const data = await client.DescribeSearchBugInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateEDRManualScan", async function () {
    try {
       const data = await client.CreateEDRManualScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageSensitiveWhitelist", async function () {
    try {
       const data = await client.DeleteImageSensitiveWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterNodeList", async function () {
    try {
       const data = await client.DescribeClusterNodeList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyAlarmDetail", async function () {
    try {
       const data = await client.DescribeAccessKeyAlarmDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetSecurityAnalysisSwitch", async function () {
    try {
       const data = await client.ModifyDspmAssetSecurityAnalysisSwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeOrganizationUserInfo", async function () {
    try {
       const data = await client.DescribeOrganizationUserInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAccessKeyCheckTask", async function () {
    try {
       const data = await client.CreateAccessKeyCheckTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSubnetAssets", async function () {
    try {
       const data = await client.DescribeSubnetAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageVulListExportJob", async function () {
    try {
       const data = await client.CreateImageVulListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyComplianceGroupList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyComplianceGroupList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmApproveStatus", async function () {
    try {
       const data = await client.ModifyDspmApproveStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateBaselineAggregatedItemExportJob", async function () {
    try {
       const data = await client.CreateBaselineAggregatedItemExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyAsset", async function () {
    try {
       const data = await client.DescribeAccessKeyAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineCalculatingStatisticsPolicyIDList", async function () {
    try {
       const data = await client.DescribeBaselineCalculatingStatisticsPolicyIDList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyClusterDefendStatus", async function () {
    try {
       const data = await client.ModifyClusterDefendStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentHostList", async function () {
    try {
       const data = await client.DescribeAIAgentHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePodContainerList", async function () {
    try {
       const data = await client.DescribePodContainerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertList", async function () {
    try {
       const data = await client.DescribeEdrAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertMultiAttackStages", async function () {
    try {
       const data = await client.DescribeEdrAlertMultiAttackStages({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmAssetsExportJob", async function () {
    try {
       const data = await client.CreateDspmAssetsExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeWebhookReceiverList", async function () {
    try {
       const data = await client.DescribeWebhookReceiverList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyComplianceGroupCopy", async function () {
    try {
       const data = await client.CreateDspmIdentifyComplianceGroupCopy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrExportJobDownloadURL", async function () {
    try {
       const data = await client.DescribeEdrExportJobDownloadURL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSCPayInfo", async function () {
    try {
       const data = await client.DescribeCSCPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageRegistryListExportJob", async function () {
    try {
       const data = await client.CreateImageRegistryListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AddNewBindRoleUser", async function () {
    try {
       const data = await client.AddNewBindRoleUser({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetDataScanTaskStatus", async function () {
    try {
       const data = await client.ModifyDspmAssetDataScanTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmLogDeliveryType", async function () {
    try {
       const data = await client.DescribeDspmLogDeliveryType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCheckConnectivityHostList", async function () {
    try {
       const data = await client.DescribeCheckConnectivityHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosRoleAccessPermissions", async function () {
    try {
       const data = await client.DescribeCosRoleAccessPermissions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreatePodServiceListExportJob", async function () {
    try {
       const data = await client.CreatePodServiceListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNotifySettingAlert", async function () {
    try {
       const data = await client.DescribeNotifySettingAlert({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyVulWhitelistSwitch", async function () {
    try {
       const data = await client.ModifyVulWhitelistSwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetBaselineRiskList", async function () {
    try {
       const data = await client.DescribeAssetBaselineRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulLabelList", async function () {
    try {
       const data = await client.DescribeVulLabelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeProcessDaemonGlobalConf", async function () {
    try {
       const data = await client.DescribeProcessDaemonGlobalConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmRiskInfo", async function () {
    try {
       const data = await client.ModifyDspmRiskInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMachineClearHistory", async function () {
    try {
       const data = await client.DescribeMachineClearHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateExposureAutoTagRule", async function () {
    try {
       const data = await client.CreateExposureAutoTagRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageExportJobList", async function () {
    try {
       const data = await client.DescribeImageExportJobList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAnalysisRobotInfo", async function () {
    try {
       const data = await client.DescribeAIAnalysisRobotInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanBaselineAssetItemList", async function () {
    try {
       const data = await client.ScanBaselineAssetItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetTagTree", async function () {
    try {
       const data = await client.DescribeAssetTagTree({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerProcessList", async function () {
    try {
       const data = await client.DescribeClusterContainerProcessList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.RetryDspmExportLog", async function () {
    try {
       const data = await client.RetryDspmExportLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageVulListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageVulListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulHostRelateComponent", async function () {
    try {
       const data = await client.DescribeVulHostRelateComponent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertThreatTags", async function () {
    try {
       const data = await client.DescribeEdrAlertThreatTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisAccessOrganization", async function () {
    try {
       const data = await client.DescribeLogAnalysisAccessOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateSkillScan", async function () {
    try {
       const data = await client.CreateSkillScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetRiskDetail", async function () {
    try {
       const data = await client.DescribeAssetRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterPodList", async function () {
    try {
       const data = await client.DescribeClusterPodList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterServiceList", async function () {
    try {
       const data = await client.DescribeClusterServiceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVulList", async function () {
    try {
       const data = await client.DescribeImageVulList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetAccountIdentify", async function () {
    try {
       const data = await client.DescribeDspmAssetAccountIdentify({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyInfoListExportJob", async function () {
    try {
       const data = await client.CreateDspmIdentifyInfoListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAuditPayInfo", async function () {
    try {
       const data = await client.DescribeCosAuditPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCSIPManualMalwareScan", async function () {
    try {
       const data = await client.CreateCSIPManualMalwareScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineIgnorePolicyList", async function () {
    try {
       const data = await client.DescribeBaselineIgnorePolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterCFGViewCFGRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterCFGViewCFGRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyVulWhitelistConfig", async function () {
    try {
       const data = await client.ModifyVulWhitelistConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CancelEdrAlertIgnore", async function () {
    try {
       const data = await client.CancelEdrAlertIgnore({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostImageList", async function () {
    try {
       const data = await client.DescribeHostImageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteCosAkAsset", async function () {
    try {
       const data = await client.DeleteCosAkAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteMachineClearHistory", async function () {
    try {
       const data = await client.DeleteMachineClearHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCFGRiskClassifyTrend", async function () {
    try {
       const data = await client.DescribeCFGRiskClassifyTrend({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssociatedAssetCount", async function () {
    try {
       const data = await client.DescribeLocalImageAssociatedAssetCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.InstallSandboxPlugin", async function () {
    try {
       const data = await client.InstallSandboxPlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.DeleteImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterRiskTrendAnalysis", async function () {
    try {
       const data = await client.DescribeRiskCenterRiskTrendAnalysis({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselinePolicy", async function () {
    try {
       const data = await client.ModifyBaselinePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAssetSyncTask", async function () {
    try {
       const data = await client.DescribeCosAssetSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.ModifyImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserSecurityLakeInfoList", async function () {
    try {
       const data = await client.DescribeUserSecurityLakeInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmRiskStrategy", async function () {
    try {
       const data = await client.ModifyDspmRiskStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineFixRecordList", async function () {
    try {
       const data = await client.DescribeBaselineFixRecordList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetTag", async function () {
    try {
       const data = await client.CreateAssetTag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateHostVulExportJob", async function () {
    try {
       const data = await client.CreateHostVulExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyCategoryList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineWebLocations", async function () {
    try {
       const data = await client.DescribeCWPMachineWebLocations({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScanTaskStatus", async function () {
    try {
       const data = await client.DescribeScanTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryScanSubTaskList", async function () {
    try {
       const data = await client.DescribeImageRegistryScanSubTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.InstallClusterAgent", async function () {
    try {
       const data = await client.InstallClusterAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateHostImageListExportJob", async function () {
    try {
       const data = await client.CreateHostImageListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulRiskRelateComponent", async function () {
    try {
       const data = await client.DescribeVulRiskRelateComponent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateEdrLessAlertExportJob", async function () {
    try {
       const data = await client.CreateEdrLessAlertExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterPodAssets", async function () {
    try {
       const data = await client.DescribeClusterPodAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyComplianceRuleRelation", async function () {
    try {
       const data = await client.DeleteDspmIdentifyComplianceRuleRelation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrExportJobList", async function () {
    try {
       const data = await client.DescribeEdrExportJobList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmWhitelistStrategy", async function () {
    try {
       const data = await client.DeleteDspmWhitelistStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetDetail", async function () {
    try {
       const data = await client.DescribeAssetDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertCountForAsset", async function () {
    try {
       const data = await client.DescribeEdrAlertCountForAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulRiskRelateHost", async function () {
    try {
       const data = await client.DescribeVulRiskRelateHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineAggregatedPolicyList", async function () {
    try {
       const data = await client.DescribeBaselineAggregatedPolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposureAutoTagAttribute", async function () {
    try {
       const data = await client.DescribeExposureAutoTagAttribute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSIPLicenseBindSchedule", async function () {
    try {
       const data = await client.DescribeCSIPLicenseBindSchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginWhiteCombinedList", async function () {
    try {
       const data = await client.DescribeLoginWhiteCombinedList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAnalysisFileDownloadURL", async function () {
    try {
       const data = await client.DescribeAIAnalysisFileDownloadURL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreatePodContainerListExportJob", async function () {
    try {
       const data = await client.CreatePodContainerListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmExportTask", async function () {
    try {
       const data = await client.DeleteDspmExportTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEDRRulesAction", async function () {
    try {
       const data = await client.ModifyEDRRulesAction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageBuildRiskListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageBuildRiskListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostKBRiskList", async function () {
    try {
       const data = await client.DescribeHostKBRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetTableList", async function () {
    try {
       const data = await client.DescribeDspmAssetTableList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageSensitiveFileDetail", async function () {
    try {
       const data = await client.DescribeLocalImageSensitiveFileDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMalwareTimingScanSetting", async function () {
    try {
       const data = await client.DescribeMalwareTimingScanSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CheckIsUltimateVersion", async function () {
    try {
       const data = await client.CheckIsUltimateVersion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPSummary", async function () {
    try {
       const data = await client.DescribeCWPSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StartOrModifyProcessDaemon", async function () {
    try {
       const data = await client.StartOrModifyProcessDaemon({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteWebhookReceivers", async function () {
    try {
       const data = await client.DeleteWebhookReceivers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyCategory", async function () {
    try {
       const data = await client.DeleteDspmIdentifyCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetAccounts", async function () {
    try {
       const data = await client.DescribeDspmAssetAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCLSLogIndexV3", async function () {
    try {
       const data = await client.DescribeCLSLogIndexV3({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNotifySetting", async function () {
    try {
       const data = await client.DescribeNotifySetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyPolicyStatus", async function () {
    try {
       const data = await client.ModifyPolicyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeOrganizationAutoShareConfig", async function () {
    try {
       const data = await client.DescribeOrganizationAutoShareConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmPersonalIdentify", async function () {
    try {
       const data = await client.DeleteDspmPersonalIdentify({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIaCFileReport", async function () {
    try {
       const data = await client.DescribeIaCFileReport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisKafkaDeliveryConfig", async function () {
    try {
       const data = await client.ModifyLogAnalysisKafkaDeliveryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserCSPMInfoList", async function () {
    try {
       const data = await client.DescribeUserCSPMInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrExcludeNetworkSegments", async function () {
    try {
       const data = await client.DescribeEdrExcludeNetworkSegments({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageScanSubTaskList", async function () {
    try {
       const data = await client.DescribeLocalImageScanSubTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageVulWhitelist", async function () {
    try {
       const data = await client.ModifyImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssetComponentRelatedImageListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssetComponentRelatedImageListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyComplianceRuleRelation", async function () {
    try {
       const data = await client.CreateDspmIdentifyComplianceRuleRelation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmLogDeliveryType", async function () {
    try {
       const data = await client.ModifyDspmLogDeliveryType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssociatedContainerListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssociatedContainerListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRaspLicenseList", async function () {
    try {
       const data = await client.DescribeRaspLicenseList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskLoginDetectConfigEDR", async function () {
    try {
       const data = await client.DescribeRiskLoginDetectConfigEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmShareUserData", async function () {
    try {
       const data = await client.DeleteDspmShareUserData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSecurityRiskTrend", async function () {
    try {
       const data = await client.DescribeSecurityRiskTrend({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeKeySandboxCredential", async function () {
    try {
       const data = await client.DescribeKeySandboxCredential({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetDataScanTask", async function () {
    try {
       const data = await client.ModifyDspmAssetDataScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.InstallKeySandboxSkill", async function () {
    try {
       const data = await client.InstallKeySandboxSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetViewRisksExportJob", async function () {
    try {
       const data = await client.CreateAssetViewRisksExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyRule", async function () {
    try {
       const data = await client.CreateDspmIdentifyRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVirusWhitelist", async function () {
    try {
       const data = await client.DescribeImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAKAnalysisDetail", async function () {
    try {
       const data = await client.DescribeAKAnalysisDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyUserDetail", async function () {
    try {
       const data = await client.DescribeAccessKeyUserDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyLocalImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.BatchModifyLocalImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrAlertCountForContainer", async function () {
    try {
       const data = await client.DescribeEdrAlertCountForContainer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterAssetViewWeakPasswordRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterAssetViewWeakPasswordRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanCSIPTaskAgain", async function () {
    try {
       const data = await client.ScanCSIPTaskAgain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateClusterListExportJob", async function () {
    try {
       const data = await client.CreateClusterListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyCategory", async function () {
    try {
       const data = await client.ModifyDspmIdentifyCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryAssetOverview", async function () {
    try {
       const data = await client.DescribeImageRegistryAssetOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeProcessDaemonHost", async function () {
    try {
       const data = await client.DescribeProcessDaemonHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineAggregatedItemList", async function () {
    try {
       const data = await client.DescribeBaselineAggregatedItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxLLMAuditRuleList", async function () {
    try {
       const data = await client.DescribeSandboxLLMAuditRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCheckViewRisks", async function () {
    try {
       const data = await client.DescribeCheckViewRisks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAnalysisRecommendQuestions", async function () {
    try {
       const data = await client.DescribeAIAnalysisRecommendQuestions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerComponentList", async function () {
    try {
       const data = await client.DescribeClusterContainerComponentList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostVulScanStatus", async function () {
    try {
       const data = await client.DescribeHostVulScanStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterWebsiteRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterWebsiteRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetProcessList", async function () {
    try {
       const data = await client.DescribeAssetProcessList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAlarmTrendData", async function () {
    try {
       const data = await client.DescribeCosAlarmTrendData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDbAssets", async function () {
    try {
       const data = await client.DescribeDbAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryConnectivityTaskResult", async function () {
    try {
       const data = await client.DescribeImageRegistryConnectivityTaskResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageLayerVulListExportJob", async function () {
    try {
       const data = await client.CreateImageLayerVulListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyOrganizationAccountStatus", async function () {
    try {
       const data = await client.ModifyOrganizationAccountStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyMachineAutoClearConfig", async function () {
    try {
       const data = await client.ModifyMachineAutoClearConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentOverview", async function () {
    try {
       const data = await client.DescribeAIAgentOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCSIPRaspLicenseUnBinds", async function () {
    try {
       const data = await client.ModifyCSIPRaspLicenseUnBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteSandboxDLPRule", async function () {
    try {
       const data = await client.DeleteSandboxDLPRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageBuildRiskList", async function () {
    try {
       const data = await client.DescribeImageBuildRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulViewVulRiskList", async function () {
    try {
       const data = await client.DescribeVulViewVulRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageLayerVulList", async function () {
    try {
       const data = await client.DescribeImageLayerVulList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisSplunkDeliveryConfig", async function () {
    try {
       const data = await client.ModifyLogAnalysisSplunkDeliveryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDomainAndIp", async function () {
    try {
       const data = await client.CreateDomainAndIp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVulWhitelist", async function () {
    try {
       const data = await client.DescribeImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisDeliverySwitch", async function () {
    try {
       const data = await client.ModifyLogAnalysisDeliverySwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageComponentList", async function () {
    try {
       const data = await client.DescribeImageComponentList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHighBaseLineRiskList", async function () {
    try {
       const data = await client.DescribeHighBaseLineRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEDRRule", async function () {
    try {
       const data = await client.ModifyEDRRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLocalImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.ModifyLocalImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteVulWhitelist", async function () {
    try {
       const data = await client.DeleteVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeKeySandboxCredentialList", async function () {
    try {
       const data = await client.DescribeKeySandboxCredentialList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageSensitiveWhitelist", async function () {
    try {
       const data = await client.ModifyImageSensitiveWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAssetTag", async function () {
    try {
       const data = await client.ModifyAssetTag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteBaselineIgnorePolicy", async function () {
    try {
       const data = await client.DeleteBaselineIgnorePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAILinkSetting", async function () {
    try {
       const data = await client.ModifyAILinkSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssets", async function () {
    try {
       const data = await client.DescribeDspmAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmApplyOrder", async function () {
    try {
       const data = await client.DeleteDspmApplyOrder({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIaCFileOverview", async function () {
    try {
       const data = await client.DescribeIaCFileOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerDetail", async function () {
    try {
       const data = await client.DescribeClusterContainerDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosRiskActionList", async function () {
    try {
       const data = await client.DescribeCosRiskActionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyRiskDetail", async function () {
    try {
       const data = await client.DescribeAccessKeyRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmAssetAccount", async function () {
    try {
       const data = await client.DeleteDspmAssetAccount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulItemList", async function () {
    try {
       const data = await client.DescribeVulItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterPodDetail", async function () {
    try {
       const data = await client.DescribeClusterPodDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageVirusWhitelist", async function () {
    try {
       const data = await client.ModifyImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanAlertDetail", async function () {
    try {
       const data = await client.DescribeSkillScanAlertDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.DescribeImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyLevelGroup", async function () {
    try {
       const data = await client.DeleteDspmIdentifyLevelGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselineUserWeakPasswordConf", async function () {
    try {
       const data = await client.ModifyBaselineUserWeakPasswordConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginTypeHost", async function () {
    try {
       const data = await client.DescribeLoginTypeHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAgentConfigSetting", async function () {
    try {
       const data = await client.ModifyAgentConfigSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetTags", async function () {
    try {
       const data = await client.DescribeAssetTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentAssetList", async function () {
    try {
       const data = await client.DescribeAIAgentAssetList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSIPMalwareScanTaskDetail", async function () {
    try {
       const data = await client.DescribeCSIPMalwareScanTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineWebApps", async function () {
    try {
       const data = await client.DescribeCWPMachineWebApps({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposureAutoTagRules", async function () {
    try {
       const data = await client.DescribeExposureAutoTagRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssociatedHostList", async function () {
    try {
       const data = await client.DescribeLocalImageAssociatedHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyRuleList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeConfigCheckRules", async function () {
    try {
       const data = await client.DescribeConfigCheckRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginWhiteHostList", async function () {
    try {
       const data = await client.DescribeLoginWhiteHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVpcAssets", async function () {
    try {
       const data = await client.DescribeVpcAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssociatedContainerList", async function () {
    try {
       const data = await client.DescribeImageAssociatedContainerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEDRScanTaskDetail", async function () {
    try {
       const data = await client.DescribeEDRScanTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEdrAlertIsolation", async function () {
    try {
       const data = await client.ModifyEdrAlertIsolation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmCkafkaStop", async function () {
    try {
       const data = await client.ModifyDspmCkafkaStop({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosInvokeUa", async function () {
    try {
       const data = await client.DescribeCosInvokeUa({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateIaCAccessToken", async function () {
    try {
       const data = await client.CreateIaCAccessToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisAccessAutoSyncConfig", async function () {
    try {
       const data = await client.ModifyLogAnalysisAccessAutoSyncConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetComponentList", async function () {
    try {
       const data = await client.DescribeAssetComponentList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmRiskStrategy", async function () {
    try {
       const data = await client.DescribeDspmRiskStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.OperateRiskRulePolicy", async function () {
    try {
       const data = await client.OperateRiskRulePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeReverseShellSystemPolicyConfig", async function () {
    try {
       const data = await client.DescribeReverseShellSystemPolicyConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskTrendData", async function () {
    try {
       const data = await client.DescribeRiskTrendData({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskRules", async function () {
    try {
       const data = await client.DescribeRiskRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulFixTask", async function () {
    try {
       const data = await client.CreateVulFixTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetSyncTaskStatus", async function () {
    try {
       const data = await client.DescribeAssetSyncTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosRiskScanTask", async function () {
    try {
       const data = await client.DescribeCosRiskScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.AddLoginWhiteLists", async function () {
    try {
       const data = await client.AddLoginWhiteLists({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterDetail", async function () {
    try {
       const data = await client.DescribeClusterDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ExportTasks", async function () {
    try {
       const data = await client.ExportTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.BatchModifyImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposeRiskStatistics", async function () {
    try {
       const data = await client.DescribeExposeRiskStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateSandboxLLMAuditRule", async function () {
    try {
       const data = await client.CreateSandboxLLMAuditRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLocalImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.ModifyLocalImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssociatedHostList", async function () {
    try {
       const data = await client.DescribeImageAssociatedHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLocalImageVirusWhitelist", async function () {
    try {
       const data = await client.ModifyLocalImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteSandboxFileRule", async function () {
    try {
       const data = await client.DeleteSandboxFileRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmSupportedAssetType", async function () {
    try {
       const data = await client.DescribeDspmSupportedAssetType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmRiskStrategy", async function () {
    try {
       const data = await client.CreateDspmRiskStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLoginWhiteLearnEDR", async function () {
    try {
       const data = await client.ModifyLoginWhiteLearnEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserDspmInfoList", async function () {
    try {
       const data = await client.DescribeUserDspmInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIScheduleStats", async function () {
    try {
       const data = await client.DescribeAIScheduleStats({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.OperateRisk", async function () {
    try {
       const data = await client.OperateRisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisCLSDelivery", async function () {
    try {
       const data = await client.DescribeLogAnalysisCLSDelivery({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssociatedSuperNodeListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssociatedSuperNodeListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEdrLogCollectPath", async function () {
    try {
       const data = await client.ModifyEdrLogCollectPath({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmApplyHistory", async function () {
    try {
       const data = await client.DescribeDspmApplyHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAILinkSetting", async function () {
    try {
       const data = await client.DescribeAILinkSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateBaselineMainTaskExportJob", async function () {
    try {
       const data = await client.CreateBaselineMainTaskExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ExportClientSettingHostList", async function () {
    try {
       const data = await client.ExportClientSettingHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDefaultSecurityScoreRule", async function () {
    try {
       const data = await client.DescribeDefaultSecurityScoreRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostVulRiskEventList", async function () {
    try {
       const data = await client.DescribeHostVulRiskEventList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNetAttackSetting", async function () {
    try {
       const data = await client.DescribeNetAttackSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeKBDetail", async function () {
    try {
       const data = await client.DescribeKBDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAnalysisHistory", async function () {
    try {
       const data = await client.DescribeAIAnalysisHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineItemRiskList", async function () {
    try {
       const data = await client.DescribeBaselineItemRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyExposureAutoTagRule", async function () {
    try {
       const data = await client.ModifyExposureAutoTagRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterScanPlans", async function () {
    try {
       const data = await client.DescribeRiskCenterScanPlans({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanEDRTaskAgain", async function () {
    try {
       const data = await client.ScanEDRTaskAgain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CopyBaselinePolicy", async function () {
    try {
       const data = await client.CopyBaselinePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SyncLogAnalysisAccessConfig", async function () {
    try {
       const data = await client.SyncLogAnalysisAccessConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteSandboxACLRule", async function () {
    try {
       const data = await client.DeleteSandboxACLRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmSyncAssetsStatus", async function () {
    try {
       const data = await client.DescribeDspmSyncAssetsStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanBaselineRiskList", async function () {
    try {
       const data = await client.ScanBaselineRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisSearch", async function () {
    try {
       const data = await client.DescribeLogAnalysisSearch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAbTestUser", async function () {
    try {
       const data = await client.DescribeAbTestUser({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserCallRecord", async function () {
    try {
       const data = await client.DescribeUserCallRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssociatedSuperNodeList", async function () {
    try {
       const data = await client.DescribeImageAssociatedSuperNodeList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.CreateImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineVersionStatistics", async function () {
    try {
       const data = await client.DescribeCWPMachineVersionStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAccessTopologySummary", async function () {
    try {
       const data = await client.DescribeDspmAccessTopologySummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselinePolicyCategoryList", async function () {
    try {
       const data = await client.DescribeBaselinePolicyCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPExposures", async function () {
    try {
       const data = await client.DescribeCWPExposures({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxDLPAlertList", async function () {
    try {
       const data = await client.DescribeSandboxDLPAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageRegistry", async function () {
    try {
       const data = await client.ModifyImageRegistry({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCheckViewRisksExportJob", async function () {
    try {
       const data = await client.CreateCheckViewRisksExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageTimedScanTaskPreview", async function () {
    try {
       const data = await client.DescribeLocalImageTimedScanTaskPreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageAssociatedHostListExportJob", async function () {
    try {
       const data = await client.CreateImageAssociatedHostListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateSandboxDLPRule", async function () {
    try {
       const data = await client.CreateSandboxDLPRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterDefendQuotaInfo", async function () {
    try {
       const data = await client.DescribeClusterDefendQuotaInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulReScan", async function () {
    try {
       const data = await client.CreateVulReScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssociatedSuperNodeList", async function () {
    try {
       const data = await client.DescribeLocalImageAssociatedSuperNodeList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAlertList", async function () {
    try {
       const data = await client.DescribeAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPLicenseBindSchedule", async function () {
    try {
       const data = await client.DescribeCWPLicenseBindSchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopLocalImageScanTask", async function () {
    try {
       const data = await client.StopLocalImageScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageCICDAccessToken", async function () {
    try {
       const data = await client.CreateImageCICDAccessToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetAccount", async function () {
    try {
       const data = await client.ModifyDspmAssetAccount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEdrLogCollectPaths", async function () {
    try {
       const data = await client.DescribeEdrLogCollectPaths({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAnalysisSMTP", async function () {
    try {
       const data = await client.DescribeAIAnalysisSMTP({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAccessTopologyIps", async function () {
    try {
       const data = await client.DescribeDspmAccessTopologyIps({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAgentRunMode", async function () {
    try {
       const data = await client.DescribeAgentRunMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyShareUserAK", async function () {
    try {
       const data = await client.ModifyShareUserAK({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCosAuditObjectSampleRate", async function () {
    try {
       const data = await client.ModifyCosAuditObjectSampleRate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulComponentRelateHost", async function () {
    try {
       const data = await client.DescribeVulComponentRelateHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanAlertList", async function () {
    try {
       const data = await client.DescribeSkillScanAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyComplianceRuleLevelInfo", async function () {
    try {
       const data = await client.ModifyDspmIdentifyComplianceRuleLevelInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxACLRuleList", async function () {
    try {
       const data = await client.DescribeSandboxACLRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyRisk", async function () {
    try {
       const data = await client.DescribeAccessKeyRisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRepositoryImageAssets", async function () {
    try {
       const data = await client.DescribeRepositoryImageAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNetScanQuotaInfo", async function () {
    try {
       const data = await client.DescribeNetScanQuotaInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselineIgnorePolicy", async function () {
    try {
       const data = await client.ModifyBaselineIgnorePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBanMode", async function () {
    try {
       const data = await client.ModifyBanMode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCFGRiskPDFReportExportJob", async function () {
    try {
       const data = await client.CreateCFGRiskPDFReportExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSIPMalwareScanTaskProgress", async function () {
    try {
       const data = await client.DescribeCSIPMalwareScanTaskProgress({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCVMAssetInfo", async function () {
    try {
       const data = await client.DescribeCVMAssetInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssetList", async function () {
    try {
       const data = await client.DescribeImageAssetList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyReverseShellSystemPolicyConfig", async function () {
    try {
       const data = await client.ModifyReverseShellSystemPolicyConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyRuleStatus", async function () {
    try {
       const data = await client.ModifyDspmIdentifyRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAgentSecurityConfig", async function () {
    try {
       const data = await client.ModifyAgentSecurityConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateScanTask", async function () {
    try {
       const data = await client.CreateScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.TestWebhookReceiver", async function () {
    try {
       const data = await client.TestWebhookReceiver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssociatedClusterListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssociatedClusterListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCFGRiskStatistics", async function () {
    try {
       const data = await client.DescribeCFGRiskStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageVirusListExportJob", async function () {
    try {
       const data = await client.CreateImageVirusListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeEDRScanRecordList", async function () {
    try {
       const data = await client.DescribeEDRScanRecordList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SendDspmAssetLoginSmsCode", async function () {
    try {
       const data = await client.SendDspmAssetLoginSmsCode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetViewVulRiskList", async function () {
    try {
       const data = await client.DescribeAssetViewVulRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClbListenerRules", async function () {
    try {
       const data = await client.DescribeClbListenerRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginTypeGlobalConf", async function () {
    try {
       const data = await client.DescribeLoginTypeGlobalConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyWhiteList", async function () {
    try {
       const data = await client.DescribeAccessKeyWhiteList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreatePublicAssetsExportJob", async function () {
    try {
       const data = await client.CreatePublicAssetsExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineDetail", async function () {
    try {
       const data = await client.DescribeCWPMachineDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineJars", async function () {
    try {
       const data = await client.DescribeCWPMachineJars({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetFieldList", async function () {
    try {
       const data = await client.DescribeDspmAssetFieldList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageBuildRiskDetail", async function () {
    try {
       const data = await client.DescribeImageBuildRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterServerRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterServerRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveFileCategoryList", async function () {
    try {
       const data = await client.DescribeImageSensitiveFileCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVdbAndPocInfo", async function () {
    try {
       const data = await client.DescribeVdbAndPocInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCallRecord", async function () {
    try {
       const data = await client.DescribeCallRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetOverview", async function () {
    try {
       const data = await client.DescribeAssetOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxACLRuleStatus", async function () {
    try {
       const data = await client.ModifySandboxACLRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UpdateClusterOwner", async function () {
    try {
       const data = await client.UpdateClusterOwner({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyComplianceGroupDetail", async function () {
    try {
       const data = await client.DescribeDspmIdentifyComplianceGroupDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposePath", async function () {
    try {
       const data = await client.DescribeExposePath({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageBuildRiskListExportJob", async function () {
    try {
       const data = await client.CreateImageBuildRiskListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageAssociatedContainerListExportJob", async function () {
    try {
       const data = await client.CreateImageAssociatedContainerListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmExportTask", async function () {
    try {
       const data = await client.CreateDspmExportTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DisableAISchedule", async function () {
    try {
       const data = await client.DisableAISchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposeRisks", async function () {
    try {
       const data = await client.DescribeExposeRisks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAccessKeyAlarm", async function () {
    try {
       const data = await client.DescribeAccessKeyAlarm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineUsers", async function () {
    try {
       const data = await client.DescribeCWPMachineUsers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanResult", async function () {
    try {
       const data = await client.DescribeSkillScanResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSCFFunctionList", async function () {
    try {
       const data = await client.DescribeSCFFunctionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBruteAttackRules", async function () {
    try {
       const data = await client.ModifyBruteAttackRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssetDetail", async function () {
    try {
       const data = await client.DescribeImageAssetDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserInfo", async function () {
    try {
       const data = await client.DescribeUserInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageAssociatedAssetCount", async function () {
    try {
       const data = await client.DescribeImageAssociatedAssetCount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePublicIpAssets", async function () {
    try {
       const data = await client.DescribePublicIpAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CheckCWPExposePathPermission", async function () {
    try {
       const data = await client.CheckCWPExposePathPermission({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUserImageScanInfoList", async function () {
    try {
       const data = await client.DescribeUserImageScanInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageCICDAccessTokenList", async function () {
    try {
       const data = await client.DescribeImageCICDAccessTokenList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyShareQuota", async function () {
    try {
       const data = await client.ModifyShareQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteAssetFilterView", async function () {
    try {
       const data = await client.DeleteAssetFilterView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineApps", async function () {
    try {
       const data = await client.DescribeCWPMachineApps({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateRiskCenterScanTask", async function () {
    try {
       const data = await client.CreateRiskCenterScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmIdentifyComplianceCategoryRelation", async function () {
    try {
       const data = await client.DeleteDspmIdentifyComplianceCategoryRelation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIScheduleTaskList", async function () {
    try {
       const data = await client.DescribeAIScheduleTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateBaselineFixRecordExportJob", async function () {
    try {
       const data = await client.CreateBaselineFixRecordExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteEDRScanTask", async function () {
    try {
       const data = await client.DeleteEDRScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCFGRisksExportJob", async function () {
    try {
       const data = await client.CreateCFGRisksExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisAccessConfig", async function () {
    try {
       const data = await client.DescribeLogAnalysisAccessConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAssetAccountPrivileges", async function () {
    try {
       const data = await client.ModifyDspmAssetAccountPrivileges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxDLPRuleStatus", async function () {
    try {
       const data = await client.ModifySandboxDLPRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCosAuditObjectIdentifyStatus", async function () {
    try {
       const data = await client.ModifyCosAuditObjectIdentifyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTopAttackInfo", async function () {
    try {
       const data = await client.DescribeTopAttackInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLoginWhiteLearnListEDR", async function () {
    try {
       const data = await client.DescribeLoginWhiteLearnListEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageRegistryTimedScanTaskConfig", async function () {
    try {
       const data = await client.CreateImageRegistryTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAssetTags", async function () {
    try {
       const data = await client.ModifyAssetTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterContainerPortList", async function () {
    try {
       const data = await client.DescribeClusterContainerPortList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeModifyMachinesLoginTypeTasks", async function () {
    try {
       const data = await client.DescribeModifyMachinesLoginTypeTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCosAuditMonitorAccount", async function () {
    try {
       const data = await client.ModifyCosAuditMonitorAccount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRegistryRegionList", async function () {
    try {
       const data = await client.DescribeRegistryRegionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmPersonalIdentify", async function () {
    try {
       const data = await client.ModifyDspmPersonalIdentify({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyInfo", async function () {
    try {
       const data = await client.DescribeDspmIdentifyInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosPolicy", async function () {
    try {
       const data = await client.DescribeCosPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBruteAttackConfigEDR", async function () {
    try {
       const data = await client.ModifyBruteAttackConfigEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssetListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssetListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageComponentListExportJob", async function () {
    try {
       const data = await client.CreateImageComponentListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DownloadDspmExportLog", async function () {
    try {
       const data = await client.DownloadDspmExportLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxDLPRuleList", async function () {
    try {
       const data = await client.DescribeSandboxDLPRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyPayConfig", async function () {
    try {
       const data = await client.ModifyPayConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScanStatistic", async function () {
    try {
       const data = await client.DescribeScanStatistic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyMachineRemark", async function () {
    try {
       const data = await client.ModifyMachineRemark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeWebhookPolicyList", async function () {
    try {
       const data = await client.DescribeWebhookPolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmStatistics", async function () {
    try {
       const data = await client.DescribeDspmStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisCLSDeliveryDetail", async function () {
    try {
       const data = await client.ModifyLogAnalysisCLSDeliveryDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageVulWhitelist", async function () {
    try {
       const data = await client.CreateImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExportJobDownloadURL", async function () {
    try {
       const data = await client.DescribeExportJobDownloadURL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskRuleParams", async function () {
    try {
       const data = await client.DescribeRiskRuleParams({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAkAsset", async function () {
    try {
       const data = await client.DescribeCosAkAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteRiskScanTask", async function () {
    try {
       const data = await client.DeleteRiskScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosIpInvokeLog", async function () {
    try {
       const data = await client.DescribeCosIpInvokeLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmBackupLogList", async function () {
    try {
       const data = await client.DescribeDspmBackupLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAllAssetsExportJob", async function () {
    try {
       const data = await client.CreateAllAssetsExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisAccessSyncList", async function () {
    try {
       const data = await client.DescribeLogAnalysisAccessSyncList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeKBUpdatableMachineList", async function () {
    try {
       const data = await client.DescribeKBUpdatableMachineList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRiskCenterScanTask", async function () {
    try {
       const data = await client.ModifyRiskCenterScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SendDspmCkafkaTest", async function () {
    try {
       const data = await client.SendDspmCkafkaTest({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosRoleAccessPermission", async function () {
    try {
       const data = await client.DescribeCosRoleAccessPermission({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveWhitelist", async function () {
    try {
       const data = await client.DescribeImageSensitiveWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIaCFileList", async function () {
    try {
       const data = await client.DescribeIaCFileList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosActionList", async function () {
    try {
       const data = await client.DescribeCosActionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifyAgentOfflineDuration", async function () {
    try {
       const data = await client.ModifyNotifyAgentOfflineDuration({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.CreateLocalImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineUserOtherConf", async function () {
    try {
       const data = await client.DescribeBaselineUserOtherConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterAssetList", async function () {
    try {
       const data = await client.DescribeClusterAssetList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixableMachineList", async function () {
    try {
       const data = await client.DescribeVulFixableMachineList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetFilterView", async function () {
    try {
       const data = await client.CreateAssetFilterView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateHighBaseLineRisksExportJob", async function () {
    try {
       const data = await client.CreateHighBaseLineRisksExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageTimedScanTaskConfig", async function () {
    try {
       const data = await client.DescribeLocalImageTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteExposureAutoTagRule", async function () {
    try {
       const data = await client.DeleteExposureAutoTagRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTaskLogList", async function () {
    try {
       const data = await client.DescribeTaskLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageRegistryScanTaskList", async function () {
    try {
       const data = await client.DescribeImageRegistryScanTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulScanManual", async function () {
    try {
       const data = await client.CreateVulScanManual({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyLocalImageTimedScanTaskConfig", async function () {
    try {
       const data = await client.BatchModifyLocalImageTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixedHostDetail", async function () {
    try {
       const data = await client.DescribeVulFixedHostDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.CreateLocalImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAuditFilterStrategy", async function () {
    try {
       const data = await client.DescribeDspmAuditFilterStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyRuleTestResult", async function () {
    try {
       const data = await client.DescribeDspmIdentifyRuleTestResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeComplianceStatistics", async function () {
    try {
       const data = await client.DescribeComplianceStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetTree", async function () {
    try {
       const data = await client.DescribeAssetTree({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSourceIPAsset", async function () {
    try {
       const data = await client.DescribeSourceIPAsset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBaselineUserOtherConf", async function () {
    try {
       const data = await client.ModifyBaselineUserOtherConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateIaCFileExportJob", async function () {
    try {
       const data = await client.CreateIaCFileExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxFileRuleList", async function () {
    try {
       const data = await client.DescribeSandboxFileRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostVulRiskList", async function () {
    try {
       const data = await client.DescribeHostVulRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisCategoryTree", async function () {
    try {
       const data = await client.DescribeLogAnalysisCategoryTree({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxACLAlertList", async function () {
    try {
       const data = await client.DescribeSandboxACLAlertList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageVulWhitelist", async function () {
    try {
       const data = await client.CreateLocalImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAuditFilterStrategy", async function () {
    try {
       const data = await client.ModifyDspmAuditFilterStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyMalwareTimingScanSettings", async function () {
    try {
       const data = await client.ModifyMalwareTimingScanSettings({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosBucketBillingInfo", async function () {
    try {
       const data = await client.DescribeCosBucketBillingInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterBaselineRiskPolicyList", async function () {
    try {
       const data = await client.DescribeClusterBaselineRiskPolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTaskLogURL", async function () {
    try {
       const data = await client.DescribeTaskLogURL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLoginWhiteCustomEDR", async function () {
    try {
       const data = await client.DeleteLoginWhiteCustomEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPTaskDuration", async function () {
    try {
       const data = await client.DescribeCWPTaskDuration({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisStoreRegion", async function () {
    try {
       const data = await client.ModifyLogAnalysisStoreRegion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmRestoreLogTask", async function () {
    try {
       const data = await client.ModifyDspmRestoreLogTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmAssetIdentifyInfoExportJob", async function () {
    try {
       const data = await client.CreateDspmAssetIdentifyInfoExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteIaCFile", async function () {
    try {
       const data = await client.DeleteIaCFile({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageCICDAccessToken", async function () {
    try {
       const data = await client.ModifyImageCICDAccessToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClbTargets", async function () {
    try {
       const data = await client.DescribeClbTargets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanBaselinePolicyList", async function () {
    try {
       const data = await client.ScanBaselinePolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateCosAssetSyncTask", async function () {
    try {
       const data = await client.CreateCosAssetSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyInfoList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ExportCSIPMalwareScanTaskDetail", async function () {
    try {
       const data = await client.ExportCSIPMalwareScanTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmAccessRecord", async function () {
    try {
       const data = await client.ModifyDspmAccessRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyExposureTag", async function () {
    try {
       const data = await client.ModifyExposureTag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmLogTypeConfigList", async function () {
    try {
       const data = await client.DescribeDspmLogTypeConfigList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyLocalImageVirusWhitelist", async function () {
    try {
       const data = await client.BatchModifyLocalImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteCSIPMalwareScanTask", async function () {
    try {
       const data = await client.DeleteCSIPMalwareScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxLLMAuditRuleStatus", async function () {
    try {
       const data = await client.ModifySandboxLLMAuditRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyWebhookReceiver", async function () {
    try {
       const data = await client.ModifyWebhookReceiver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteCluster", async function () {
    try {
       const data = await client.DeleteCluster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.CreateImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetIds", async function () {
    try {
       const data = await client.DescribeDspmAssetIds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExportJobManageList", async function () {
    try {
       const data = await client.DescribeExportJobManageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAuditDictionaryList", async function () {
    try {
       const data = await client.DescribeCosAuditDictionaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskBucketList", async function () {
    try {
       const data = await client.DescribeRiskBucketList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIpInvokeRecord", async function () {
    try {
       const data = await client.DescribeIpInvokeRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineEnvs", async function () {
    try {
       const data = await client.DescribeCWPMachineEnvs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmRiskDetail", async function () {
    try {
       const data = await client.DescribeDspmRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNetScanVulRiskDetail", async function () {
    try {
       const data = await client.DescribeNetScanVulRiskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmSessionList", async function () {
    try {
       const data = await client.DescribeDspmSessionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSCFFunctionVersionList", async function () {
    try {
       const data = await client.DescribeSCFFunctionVersionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCallRecord", async function () {
    try {
       const data = await client.DescribeRiskCallRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterNamespaceList", async function () {
    try {
       const data = await client.DescribeClusterNamespaceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageSensitiveInfoListExportJob", async function () {
    try {
       const data = await client.CreateImageSensitiveInfoListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopRiskCenterTask", async function () {
    try {
       const data = await client.StopRiskCenterTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageLastSyncTime", async function () {
    try {
       const data = await client.DescribeLocalImageLastSyncTime({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAccessKeySyncTask", async function () {
    try {
       const data = await client.CreateAccessKeySyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyExposureAutoTagRuleStatus", async function () {
    try {
       const data = await client.ModifyExposureAutoTagRuleStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselinePolicyList", async function () {
    try {
       const data = await client.DescribeBaselinePolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmApplyingIdentifyComplianceGroup", async function () {
    try {
       const data = await client.ModifyDspmApplyingIdentifyComplianceGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageVirusWhitelist", async function () {
    try {
       const data = await client.CreateImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopCSIPManualMalwareScan", async function () {
    try {
       const data = await client.StopCSIPManualMalwareScan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateIaCFileReScanTask", async function () {
    try {
       const data = await client.CreateIaCFileReScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmPersonApplyHistory", async function () {
    try {
       const data = await client.DescribeDspmPersonApplyHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCustomRiskRules", async function () {
    try {
       const data = await client.DescribeCustomRiskRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopEDRScanTask", async function () {
    try {
       const data = await client.StopEDRScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssetList", async function () {
    try {
       const data = await client.DescribeLocalImageAssetList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScanReportList", async function () {
    try {
       const data = await client.DescribeScanReportList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifyMember", async function () {
    try {
       const data = await client.ModifyNotifyMember({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixRecommendList", async function () {
    try {
       const data = await client.DescribeVulFixRecommendList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageVulSummaryList", async function () {
    try {
       const data = await client.DescribeLocalImageVulSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyUebaRuleSwitch", async function () {
    try {
       const data = await client.ModifyUebaRuleSwitch({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyRuleDetail", async function () {
    try {
       const data = await client.DescribeDspmIdentifyRuleDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageRegistryConnectivityTask", async function () {
    try {
       const data = await client.CreateImageRegistryConnectivityTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageRegistry", async function () {
    try {
       const data = await client.DeleteImageRegistry({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmApplyOrderList", async function () {
    try {
       const data = await client.DescribeDspmApplyOrderList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyComplianceCategoryRuleList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyComplianceCategoryRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyNotifyAssetConfig", async function () {
    try {
       const data = await client.ModifyNotifyAssetConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScanTaskRecordList", async function () {
    try {
       const data = await client.DescribeScanTaskRecordList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeScfCustomDomainEndpoints", async function () {
    try {
       const data = await client.DescribeScfCustomDomainEndpoints({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAssetComponentListExportJob", async function () {
    try {
       const data = await client.CreateAssetComponentListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosOverview", async function () {
    try {
       const data = await client.DescribeCosOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageScanTaskList", async function () {
    try {
       const data = await client.DescribeLocalImageScanTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyRaspLicenseBinds", async function () {
    try {
       const data = await client.ModifyRaspLicenseBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterInstallCommand", async function () {
    try {
       const data = await client.DescribeClusterInstallCommand({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineInitServices", async function () {
    try {
       const data = await client.DescribeCWPMachineInitServices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeOtherCloudAssets", async function () {
    try {
       const data = await client.DescribeOtherCloudAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineWebServices", async function () {
    try {
       const data = await client.DescribeCWPMachineWebServices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLocalImageVulWhitelist", async function () {
    try {
       const data = await client.ModifyLocalImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxACLRule", async function () {
    try {
       const data = await client.ModifySandboxACLRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAbnormalCallRecord", async function () {
    try {
       const data = await client.DescribeAbnormalCallRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeListenerList", async function () {
    try {
       const data = await client.DescribeListenerList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateAISchedule", async function () {
    try {
       const data = await client.CreateAISchedule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAkInvokeIpList", async function () {
    try {
       const data = await client.DescribeCosAkInvokeIpList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBackendScanEngineRegionList", async function () {
    try {
       const data = await client.DescribeBackendScanEngineRegionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmLogList", async function () {
    try {
       const data = await client.DescribeDspmLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineSystemCategoryList", async function () {
    try {
       const data = await client.DescribeBaselineSystemCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLocalImageTimedScanTaskConfig", async function () {
    try {
       const data = await client.ModifyLocalImageTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyComplianceCategoryRelation", async function () {
    try {
       const data = await client.CreateDspmIdentifyComplianceCategoryRelation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.SyncDspmUsers", async function () {
    try {
       const data = await client.SyncDspmUsers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveFileList", async function () {
    try {
       const data = await client.DescribeImageSensitiveFileList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVirusList", async function () {
    try {
       const data = await client.DescribeImageVirusList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.DescribeLocalImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyOrganizationAutoShareConfig", async function () {
    try {
       const data = await client.ModifyOrganizationAutoShareConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteAIAnalysisSMTPAccess", async function () {
    try {
       const data = await client.DeleteAIAnalysisSMTPAccess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageAssetComponentListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageAssetComponentListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageVirusWhitelist", async function () {
    try {
       const data = await client.DescribeLocalImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageRegistryScanTask", async function () {
    try {
       const data = await client.CreateImageRegistryScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCVMAssets", async function () {
    try {
       const data = await client.DescribeCVMAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMachineLoginType", async function () {
    try {
       const data = await client.DescribeMachineLoginType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmApplyOrder", async function () {
    try {
       const data = await client.CreateDspmApplyOrder({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxFileRule", async function () {
    try {
       const data = await client.ModifySandboxFileRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosIpInvokeRecordFile", async function () {
    try {
       const data = await client.DescribeCosIpInvokeRecordFile({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBucketInvokeIpList", async function () {
    try {
       const data = await client.DescribeBucketInvokeIpList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmIdentifyIdList", async function () {
    try {
       const data = await client.DescribeDspmIdentifyIdList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCSIPRaspLicenseBinds", async function () {
    try {
       const data = await client.ModifyCSIPRaspLicenseBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageComponentList", async function () {
    try {
       const data = await client.DescribeLocalImageComponentList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineSystemPkgs", async function () {
    try {
       const data = await client.DescribeCWPMachineSystemPkgs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmBackupSetting", async function () {
    try {
       const data = await client.ModifyDspmBackupSetting({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageSyncTask", async function () {
    try {
       const data = await client.CreateLocalImageSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineUserWeakPasswordConf", async function () {
    try {
       const data = await client.DescribeBaselineUserWeakPasswordConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachinePorts", async function () {
    try {
       const data = await client.DescribeCWPMachinePorts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineSystems", async function () {
    try {
       const data = await client.DescribeCWPMachineSystems({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UninstallClusterAgent", async function () {
    try {
       const data = await client.UninstallClusterAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyComplianceGroupStatus", async function () {
    try {
       const data = await client.ModifyDspmIdentifyComplianceGroupStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeComplianceOverview", async function () {
    try {
       const data = await client.DescribeComplianceOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMachineGeneral", async function () {
    try {
       const data = await client.DescribeMachineGeneral({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUebaBehaviorSummary", async function () {
    try {
       const data = await client.DescribeUebaBehaviorSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNFSScanHost", async function () {
    try {
       const data = await client.DescribeNFSScanHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageSensitiveFileList", async function () {
    try {
       const data = await client.DescribeLocalImageSensitiveFileList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmCkafkaRouteList", async function () {
    try {
       const data = await client.DescribeDspmCkafkaRouteList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulIgnoreRuleList", async function () {
    try {
       const data = await client.DescribeVulIgnoreRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeUebaUserSummary", async function () {
    try {
       const data = await client.DescribeUebaUserSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLastScanTaskInfo", async function () {
    try {
       const data = await client.DescribeLastScanTaskInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosAuditAppIdList", async function () {
    try {
       const data = await client.DescribeCosAuditAppIdList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineMainTaskList", async function () {
    try {
       const data = await client.DescribeBaselineMainTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmApproveHistoryExportJob", async function () {
    try {
       const data = await client.CreateDspmApproveHistoryExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmBackupLogList", async function () {
    try {
       const data = await client.DeleteDspmBackupLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeNotifySettingAk", async function () {
    try {
       const data = await client.DescribeNotifySettingAk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTaskPredictCostQuota", async function () {
    try {
       const data = await client.DescribeTaskPredictCostQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskScanCronConfig", async function () {
    try {
       const data = await client.DescribeRiskScanCronConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmIdentifyCategory", async function () {
    try {
       const data = await client.CreateDspmIdentifyCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLicenseStatus", async function () {
    try {
       const data = await client.DescribeLicenseStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageVirusWhitelist", async function () {
    try {
       const data = await client.CreateLocalImageVirusWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetIdentifyInfoList", async function () {
    try {
       const data = await client.DescribeDspmAssetIdentifyInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachinePlanTasks", async function () {
    try {
       const data = await client.DescribeCWPMachinePlanTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteBaselineSelfDefinedPolicyList", async function () {
    try {
       const data = await client.DeleteBaselineSelfDefinedPolicyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixSnapshotPreCheck", async function () {
    try {
       const data = await client.DescribeVulFixSnapshotPreCheck({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanUsageStat", async function () {
    try {
       const data = await client.DescribeSkillScanUsageStat({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLogAnalysisAccessConfig", async function () {
    try {
       const data = await client.ModifyLogAnalysisAccessConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixedList", async function () {
    try {
       const data = await client.DescribeVulFixedList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSkillScanPayInfo", async function () {
    try {
       const data = await client.DescribeSkillScanPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageSensitiveWhitelist", async function () {
    try {
       const data = await client.CreateImageSensitiveWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetTagAttributes", async function () {
    try {
       const data = await client.DescribeAssetTagAttributes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateLocalImageSensitiveFileListExportJob", async function () {
    try {
       const data = await client.CreateLocalImageSensitiveFileListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.UpdateAlertStatusList", async function () {
    try {
       const data = await client.UpdateAlertStatusList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteCosPolicy", async function () {
    try {
       const data = await client.DeleteCosPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineSyncConf", async function () {
    try {
       const data = await client.DescribeBaselineSyncConf({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCSIPLicenseBinds", async function () {
    try {
       const data = await client.ModifyCSIPLicenseBinds({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeOrganizationInfo", async function () {
    try {
       const data = await client.DescribeOrganizationInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmCkafkaStart", async function () {
    try {
       const data = await client.ModifyDspmCkafkaStart({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateVulFixRetryTask", async function () {
    try {
       const data = await client.CreateVulFixRetryTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeClusterSummary", async function () {
    try {
       const data = await client.DescribeClusterSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyBruteAttackBanStatus", async function () {
    try {
       const data = await client.ModifyBruteAttackBanStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisKafkaInstances", async function () {
    try {
       const data = await client.DescribeLogAnalysisKafkaInstances({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteIaCAccessToken", async function () {
    try {
       const data = await client.DeleteIaCAccessToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageVulList", async function () {
    try {
       const data = await client.DescribeLocalImageVulList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePostPayStatus", async function () {
    try {
       const data = await client.DescribePostPayStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteEDRRules", async function () {
    try {
       const data = await client.DeleteEDRRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageSensitiveFileWhitelist", async function () {
    try {
       const data = await client.DescribeImageSensitiveFileWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateComplianceRiskExportJob", async function () {
    try {
       const data = await client.CreateComplianceRiskExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmRestoreLogList", async function () {
    try {
       const data = await client.DeleteDspmRestoreLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyLoginWhiteCustomEDR", async function () {
    try {
       const data = await client.ModifyLoginWhiteCustomEDR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmRisk", async function () {
    try {
       const data = await client.DescribeDspmRisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCFWAssetStatistics", async function () {
    try {
       const data = await client.DescribeCFWAssetStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmRiskExportJob", async function () {
    try {
       const data = await client.CreateDspmRiskExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.RevertDspmAssetAccount", async function () {
    try {
       const data = await client.RevertDspmAssetAccount({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBanStatus", async function () {
    try {
       const data = await client.DescribeBanStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyVulScanPeriodic", async function () {
    try {
       const data = await client.ModifyVulScanPeriodic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterVULViewVULRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterVULViewVULRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDynamicAssetsExportJob", async function () {
    try {
       const data = await client.CreateDynamicAssetsExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIpInfo", async function () {
    try {
       const data = await client.ModifyDspmIpInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPOrderList", async function () {
    try {
       const data = await client.DescribeCWPOrderList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageVulSummaryListExportJob", async function () {
    try {
       const data = await client.CreateImageVulSummaryListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeTagRuleAssets", async function () {
    try {
       const data = await client.DescribeTagRuleAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeExposeAssetCategory", async function () {
    try {
       const data = await client.DescribeExposeAssetCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeIaCTokenList", async function () {
    try {
       const data = await client.DescribeIaCTokenList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ScanBaselineItemList", async function () {
    try {
       const data = await client.ScanBaselineItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmCkafkaConfig", async function () {
    try {
       const data = await client.DeleteDspmCkafkaConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineWebFrames", async function () {
    try {
       const data = await client.DescribeCWPMachineWebFrames({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVULRiskAdvanceCFGList", async function () {
    try {
       const data = await client.DescribeVULRiskAdvanceCFGList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAISchedulePlanList", async function () {
    try {
       const data = await client.DescribeAISchedulePlanList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssumeRole", async function () {
    try {
       const data = await client.DescribeAssumeRole({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCosBucketList", async function () {
    try {
       const data = await client.DescribeCosBucketList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineOsList", async function () {
    try {
       const data = await client.DescribeCWPMachineOsList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeGatewayAssets", async function () {
    try {
       const data = await client.DescribeGatewayAssets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribePreventUninstallHost", async function () {
    try {
       const data = await client.DescribePreventUninstallHost({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAccessRecord", async function () {
    try {
       const data = await client.DescribeDspmAccessRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxACLSystemRuleList", async function () {
    try {
       const data = await client.DescribeSandboxACLSystemRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteSandboxLLMAuditRule", async function () {
    try {
       const data = await client.DeleteSandboxLLMAuditRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulScanTaskList", async function () {
    try {
       const data = await client.DescribeVulScanTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCWPMachineProcess", async function () {
    try {
       const data = await client.DescribeCWPMachineProcess({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteAssetTag", async function () {
    try {
       const data = await client.DeleteAssetTag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ExportEDRRules", async function () {
    try {
       const data = await client.ExportEDRRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxLLMAuditSystemRuleList", async function () {
    try {
       const data = await client.DescribeSandboxLLMAuditSystemRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteDspmRiskStrategy", async function () {
    try {
       const data = await client.DeleteDspmRiskStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisSplunkDelivery", async function () {
    try {
       const data = await client.DescribeLogAnalysisSplunkDelivery({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmSyncUsersStatus", async function () {
    try {
       const data = await client.DescribeDspmSyncUsersStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateImageAssociatedSuperNodeListExportJob", async function () {
    try {
       const data = await client.CreateImageAssociatedSuperNodeListExportJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ResetDspmAssetAccountPassword", async function () {
    try {
       const data = await client.ResetDspmAssetAccountPassword({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmDictionaryList", async function () {
    try {
       const data = await client.DescribeDspmDictionaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CheckImageRegistryInstanceNameDuplicate", async function () {
    try {
       const data = await client.CheckImageRegistryInstanceNameDuplicate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSCFAliasList", async function () {
    try {
       const data = await client.DescribeSCFAliasList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetSupportedPrivileges", async function () {
    try {
       const data = await client.DescribeDspmAssetSupportedPrivileges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmApproveOrderList", async function () {
    try {
       const data = await client.DescribeDspmApproveOrderList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeSandboxDLPSystemRuleList", async function () {
    try {
       const data = await client.DescribeSandboxDLPSystemRuleList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisKafkaRouters", async function () {
    try {
       const data = await client.DescribeLogAnalysisKafkaRouters({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeRiskCenterAssetViewCFGRiskList", async function () {
    try {
       const data = await client.DescribeRiskCenterAssetViewCFGRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyComplianceGroup", async function () {
    try {
       const data = await client.ModifyDspmIdentifyComplianceGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageRegistryScanTask", async function () {
    try {
       const data = await client.DeleteImageRegistryScanTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.VerifyDspmAssetLoginCode", async function () {
    try {
       const data = await client.VerifyDspmAssetLoginCode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAssetTagsByAssetInfo", async function () {
    try {
       const data = await client.ModifyAssetTagsByAssetInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyBaselinePolicy", async function () {
    try {
       const data = await client.BatchModifyBaselinePolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.DeleteImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifySandboxDLPRule", async function () {
    try {
       const data = await client.ModifySandboxDLPRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeComplianceRiskList", async function () {
    try {
       const data = await client.DescribeComplianceRiskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisPayInfo", async function () {
    try {
       const data = await client.DescribeLogAnalysisPayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.StopPreventUninstall", async function () {
    try {
       const data = await client.StopPreventUninstall({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLocalImageAssetComponentRelatedImageList", async function () {
    try {
       const data = await client.DescribeLocalImageAssetComponentRelatedImageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCloudFunctionList", async function () {
    try {
       const data = await client.DescribeCloudFunctionList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.DeleteLocalImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeHostVulItemVPRInfo", async function () {
    try {
       const data = await client.DescribeHostVulItemVPRInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisAccessSyncTask", async function () {
    try {
       const data = await client.DescribeLogAnalysisAccessSyncTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeBaselineCategoryItemList", async function () {
    try {
       const data = await client.DescribeBaselineCategoryItemList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeLogAnalysisKafkaDelivery", async function () {
    try {
       const data = await client.DescribeLogAnalysisKafkaDelivery({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyImageBuildRiskWhitelist", async function () {
    try {
       const data = await client.ModifyImageBuildRiskWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyIaCTokenPeriod", async function () {
    try {
       const data = await client.ModifyIaCTokenPeriod({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAssetInfo", async function () {
    try {
       const data = await client.DescribeAssetInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeImageVulSummaryList", async function () {
    try {
       const data = await client.DescribeImageVulSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyDspmIdentifyInfo", async function () {
    try {
       const data = await client.ModifyDspmIdentifyInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmPersonalIdentifyList", async function () {
    try {
       const data = await client.DescribeDspmPersonalIdentifyList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIAgentCredentialLocationList", async function () {
    try {
       const data = await client.DescribeAIAgentCredentialLocationList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeAIScheduleTaskDetail", async function () {
    try {
       const data = await client.DescribeAIScheduleTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetAccountRecycledPrivileges", async function () {
    try {
       const data = await client.DescribeDspmAssetAccountRecycledPrivileges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DeleteLocalImageVulWhitelist", async function () {
    try {
       const data = await client.DeleteLocalImageVulWhitelist({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyCosAuditBucketMonitorStatus", async function () {
    try {
       const data = await client.ModifyCosAuditBucketMonitorStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeCSIPRiskStatistics", async function () {
    try {
       const data = await client.DescribeCSIPRiskStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyAgentRunPolicy", async function () {
    try {
       const data = await client.ModifyAgentRunPolicy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeMandatoryVulSet", async function () {
    try {
       const data = await client.DescribeMandatoryVulSet({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeDspmAssetAccessTopology", async function () {
    try {
       const data = await client.DescribeDspmAssetAccessTopology({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.CreateDspmAuditFilterStrategy", async function () {
    try {
       const data = await client.CreateDspmAuditFilterStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.BatchModifyImageRegistryTimedScanTaskConfig", async function () {
    try {
       const data = await client.BatchModifyImageRegistryTimedScanTaskConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.DescribeVulFixTaskDetail", async function () {
    try {
       const data = await client.DescribeVulFixTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("csip.v20221121.ModifyEdrAlertPermanentIgnore", async function () {
    try {
       const data = await client.ModifyEdrAlertPermanentIgnore({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
