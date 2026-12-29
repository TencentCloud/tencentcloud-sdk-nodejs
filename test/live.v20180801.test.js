
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.live.v20180801.Client({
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
describe("live.v20180801.test.js", function () {

it("live.v20180801.DescribeLiveSmartEraseRules", async function () {
    try {
       const data = await client.DescribeLiveSmartEraseRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterList", async function () {
    try {
       const data = await client.DescribeCasterList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarScripts", async function () {
    try {
       const data = await client.DescribeLiveAvatarScripts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveWatermarks", async function () {
    try {
       const data = await client.DescribeLiveWatermarks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeConcurrentRecordStreamNum", async function () {
    try {
       const data = await client.DescribeConcurrentRecordStreamNum({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveRecord", async function () {
    try {
       const data = await client.CreateLiveRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.UpdateLiveWatermark", async function () {
    try {
       const data = await client.UpdateLiveWatermark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveRecordTemplate", async function () {
    try {
       const data = await client.ModifyLiveRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeRecordTask", async function () {
    try {
       const data = await client.DescribeRecordTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAvatarRealtimeSession", async function () {
    try {
       const data = await client.DescribeAvatarRealtimeSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveWatermarkRule", async function () {
    try {
       const data = await client.CreateLiveWatermarkRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DropLiveStream", async function () {
    try {
       const data = await client.DropLiveStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamEventList", async function () {
    try {
       const data = await client.DescribeLiveStreamEventList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCommonMixStream", async function () {
    try {
       const data = await client.CreateCommonMixStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeHttpStatusInfoList", async function () {
    try {
       const data = await client.DescribeHttpStatusInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeProvinceIspPlayInfoList", async function () {
    try {
       const data = await client.DescribeProvinceIspPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLivePlayDomain", async function () {
    try {
       const data = await client.ModifyLivePlayDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamPushInfoList", async function () {
    try {
       const data = await client.DescribeStreamPushInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StartLiveStreamMonitor", async function () {
    try {
       const data = await client.StartLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveSnapshotRules", async function () {
    try {
       const data = await client.DescribeLiveSnapshotRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StartLiveAvatarRoom", async function () {
    try {
       const data = await client.StartLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCloudEffectList", async function () {
    try {
       const data = await client.DescribeLiveCloudEffectList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ReleaseCaster", async function () {
    try {
       const data = await client.ReleaseCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeTimeShiftStreamList", async function () {
    try {
       const data = await client.DescribeTimeShiftStreamList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveAvatarCloneFigure", async function () {
    try {
       const data = await client.DeleteLiveAvatarCloneFigure({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddCasterInputInfo", async function () {
    try {
       const data = await client.AddCasterInputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLivePadTemplate", async function () {
    try {
       const data = await client.CreateLivePadTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateManagedEditingLive", async function () {
    try {
       const data = await client.CreateManagedEditingLive({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomainReferer", async function () {
    try {
       const data = await client.DescribeLiveDomainReferer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamPackageOutputStatistics", async function () {
    try {
       const data = await client.DescribeStreamPackageOutputStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveWatermarkRule", async function () {
    try {
       const data = await client.DeleteLiveWatermarkRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveDomainReferer", async function () {
    try {
       const data = await client.ModifyLiveDomainReferer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCustomDictTemplate", async function () {
    try {
       const data = await client.CreateCustomDictTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeTopClientIpSumInfoList", async function () {
    try {
       const data = await client.DescribeTopClientIpSumInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAuditKeywordLib", async function () {
    try {
       const data = await client.CreateAuditKeywordLib({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCasterInputPushUrl", async function () {
    try {
       const data = await client.CreateCasterInputPushUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterOutputInfos", async function () {
    try {
       const data = await client.DescribeCasterOutputInfos({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveSmartEraseTemplate", async function () {
    try {
       const data = await client.DeleteLiveSmartEraseTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteAuditTemplate", async function () {
    try {
       const data = await client.DeleteAuditTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifySubtitleTemplate", async function () {
    try {
       const data = await client.ModifySubtitleTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateScreenshotTask", async function () {
    try {
       const data = await client.CreateScreenshotTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveRecordTemplates", async function () {
    try {
       const data = await client.DescribeLiveRecordTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopLiveAvatarRoom", async function () {
    try {
       const data = await client.StopLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopLiveStreamMonitor", async function () {
    try {
       const data = await client.StopLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AuthenticateDomainOwner", async function () {
    try {
       const data = await client.AuthenticateDomainOwner({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAuditTemplate", async function () {
    try {
       const data = await client.CreateAuditTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLivePlayAuthKey", async function () {
    try {
       const data = await client.ModifyLivePlayAuthKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeSubtitleTemplate", async function () {
    try {
       const data = await client.DescribeSubtitleTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeVisitTopSumInfoList", async function () {
    try {
       const data = await client.DescribeVisitTopSumInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCasterMarkWordInfo", async function () {
    try {
       const data = await client.ModifyCasterMarkWordInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddCasterLayoutInfo", async function () {
    try {
       const data = await client.AddCasterLayoutInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomainCert", async function () {
    try {
       const data = await client.DescribeLiveDomainCert({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditTemplates", async function () {
    try {
       const data = await client.DescribeAuditTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCerts", async function () {
    try {
       const data = await client.DescribeLiveCerts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddLiveWatermark", async function () {
    try {
       const data = await client.AddLiveWatermark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAreaBillBandwidthAndFluxList", async function () {
    try {
       const data = await client.DescribeAreaBillBandwidthAndFluxList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterMarkWordInfos", async function () {
    try {
       const data = await client.DescribeCasterMarkWordInfos({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCasterLayoutInfo", async function () {
    try {
       const data = await client.DeleteCasterLayoutInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveSmartEraseRule", async function () {
    try {
       const data = await client.DeleteLiveSmartEraseRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeDeliverBandwidthList", async function () {
    try {
       const data = await client.DescribeDeliverBandwidthList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyPullStreamConfig", async function () {
    try {
       const data = await client.ModifyPullStreamConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveCallbackRule", async function () {
    try {
       const data = await client.DeleteLiveCallbackRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCert", async function () {
    try {
       const data = await client.DescribeLiveCert({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveSnapshotTemplate", async function () {
    try {
       const data = await client.CreateLiveSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamOnlineList", async function () {
    try {
       const data = await client.DescribeLiveStreamOnlineList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.EnableOptimalSwitching", async function () {
    try {
       const data = await client.EnableOptimalSwitching({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAvatarRealtimeSession", async function () {
    try {
       const data = await client.CreateAvatarRealtimeSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveCallbackTemplate", async function () {
    try {
       const data = await client.DeleteLiveCallbackTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCasterMarkPicInfo", async function () {
    try {
       const data = await client.ModifyCasterMarkPicInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterPlayUrl", async function () {
    try {
       const data = await client.DescribeCasterPlayUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamPackageRemuxStatistics", async function () {
    try {
       const data = await client.DescribeStreamPackageRemuxStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTimeShiftWriteSizeInfoList", async function () {
    try {
       const data = await client.DescribeLiveTimeShiftWriteSizeInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePushAuthKey", async function () {
    try {
       const data = await client.DescribeLivePushAuthKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeletePullStreamConfig", async function () {
    try {
       const data = await client.DeletePullStreamConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCasterLayoutInfo", async function () {
    try {
       const data = await client.ModifyCasterLayoutInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StartLiveSubtitle", async function () {
    try {
       const data = await client.StartLiveSubtitle({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeTimeShiftRecordDetail", async function () {
    try {
       const data = await client.DescribeTimeShiftRecordDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeDomainBlackWhiteIpList", async function () {
    try {
       const data = await client.DescribeDomainBlackWhiteIpList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTranscodeTemplate", async function () {
    try {
       const data = await client.DescribeLiveTranscodeTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeOriginStreamInfo", async function () {
    try {
       const data = await client.DescribeOriginStreamInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopScreenshotTask", async function () {
    try {
       const data = await client.StopScreenshotTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddCasterMarkWordInfo", async function () {
    try {
       const data = await client.AddCasterMarkWordInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeMonitorReport", async function () {
    try {
       const data = await client.DescribeMonitorReport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditKeywordLibs", async function () {
    try {
       const data = await client.DescribeAuditKeywordLibs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditTemplate", async function () {
    try {
       const data = await client.DescribeAuditTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamMonitor", async function () {
    try {
       const data = await client.DescribeLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCloudEffectConfig", async function () {
    try {
       const data = await client.DescribeLiveCloudEffectConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SendLiveCloudEffect", async function () {
    try {
       const data = await client.SendLiveCloudEffect({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveWatermark", async function () {
    try {
       const data = await client.DeleteLiveWatermark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.InterruptAvatarRealtime", async function () {
    try {
       const data = await client.InterruptAvatarRealtime({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomainCertBindings", async function () {
    try {
       const data = await client.DescribeLiveDomainCertBindings({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.UnBindLiveDomainCert", async function () {
    try {
       const data = await client.UnBindLiveDomainCert({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveTimeShiftRule", async function () {
    try {
       const data = await client.CreateLiveTimeShiftRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePlayErrorCodeSumInfoList", async function () {
    try {
       const data = await client.DescribePlayErrorCodeSumInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAvatarEditingLive", async function () {
    try {
       const data = await client.CreateAvatarEditingLive({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddDelayLiveStream", async function () {
    try {
       const data = await client.AddDelayLiveStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeUploadStreamNums", async function () {
    try {
       const data = await client.DescribeUploadStreamNums({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamDayPlayInfoList", async function () {
    try {
       const data = await client.DescribeStreamDayPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePadStreamList", async function () {
    try {
       const data = await client.DescribeLivePadStreamList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyAuditKeywordLib", async function () {
    try {
       const data = await client.ModifyAuditKeywordLib({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveTranscodeRule", async function () {
    try {
       const data = await client.DeleteLiveTranscodeRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTranscodeTotalInfo", async function () {
    try {
       const data = await client.DescribeLiveTranscodeTotalInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveSnapshotRule", async function () {
    try {
       const data = await client.DeleteLiveSnapshotRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyAuditTemplate", async function () {
    try {
       const data = await client.ModifyAuditTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLivePullStreamTask", async function () {
    try {
       const data = await client.DeleteLivePullStreamTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarImageList", async function () {
    try {
       const data = await client.DescribeLiveAvatarImageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLivePadTemplate", async function () {
    try {
       const data = await client.ModifyLivePadTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveWatermark", async function () {
    try {
       const data = await client.DescribeLiveWatermark({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveAvatarRoom", async function () {
    try {
       const data = await client.ModifyLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAvatarEditingLive", async function () {
    try {
       const data = await client.DescribeAvatarEditingLive({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SendAvatarRealtimeText", async function () {
    try {
       const data = await client.SendAvatarRealtimeText({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeSubtitleTemplates", async function () {
    try {
       const data = await client.DescribeSubtitleTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.EnhanceAvatarEditingPrompt", async function () {
    try {
       const data = await client.EnhanceAvatarEditingPrompt({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveDomainCertBindings", async function () {
    try {
       const data = await client.ModifyLiveDomainCertBindings({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePullStreamConfigs", async function () {
    try {
       const data = await client.DescribePullStreamConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveTranscodeTemplate", async function () {
    try {
       const data = await client.ModifyLiveTranscodeTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveSmartEraseTemplates", async function () {
    try {
       const data = await client.DescribeLiveSmartEraseTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeDeliverLogDownList", async function () {
    try {
       const data = await client.DescribeDeliverLogDownList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCasterPgm", async function () {
    try {
       const data = await client.CreateCasterPgm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLivePullStreamTask", async function () {
    try {
       const data = await client.ModifyLivePullStreamTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveEnhanceInfoList", async function () {
    try {
       const data = await client.DescribeLiveEnhanceInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePullTransformPushInfo", async function () {
    try {
       const data = await client.DescribePullTransformPushInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveCallbackTemplate", async function () {
    try {
       const data = await client.CreateLiveCallbackTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteAuditKeywords", async function () {
    try {
       const data = await client.DeleteAuditKeywords({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomains", async function () {
    try {
       const data = await client.DescribeLiveDomains({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterLayoutInfos", async function () {
    try {
       const data = await client.DescribeCasterLayoutInfos({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCasterOutputInfo", async function () {
    try {
       const data = await client.ModifyCasterOutputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCasterPvw", async function () {
    try {
       const data = await client.CreateCasterPvw({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeSceneVideoTask", async function () {
    try {
       const data = await client.DescribeSceneVideoTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterMarkPicInfos", async function () {
    try {
       const data = await client.DescribeCasterMarkPicInfos({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCallbackTemplate", async function () {
    try {
       const data = await client.DescribeLiveCallbackTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveDomain", async function () {
    try {
       const data = await client.DeleteLiveDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveAvatarScript", async function () {
    try {
       const data = await client.ModifyLiveAvatarScript({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveCallbackTemplate", async function () {
    try {
       const data = await client.ModifyLiveCallbackTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddCasterMarkPicInfo", async function () {
    try {
       const data = await client.AddCasterMarkPicInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveTimeShiftTemplate", async function () {
    try {
       const data = await client.DeleteLiveTimeShiftTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeGroupProIspPlayInfoList", async function () {
    try {
       const data = await client.DescribeGroupProIspPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePullTransformPushInfoList", async function () {
    try {
       const data = await client.DescribePullTransformPushInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCaster", async function () {
    try {
       const data = await client.CreateCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveRecordTemplate", async function () {
    try {
       const data = await client.DescribeLiveRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveTranscodeTemplate", async function () {
    try {
       const data = await client.DeleteLiveTranscodeTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopCasterPvw", async function () {
    try {
       const data = await client.StopCasterPvw({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePullStreamTaskStatus", async function () {
    try {
       const data = await client.DescribeLivePullStreamTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SwitchBackupStream", async function () {
    try {
       const data = await client.SwitchBackupStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveSmartEraseRule", async function () {
    try {
       const data = await client.CreateLiveSmartEraseRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveSmartEraseTemplate", async function () {
    try {
       const data = await client.DescribeLiveSmartEraseTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveSnapshotTemplate", async function () {
    try {
       const data = await client.DescribeLiveSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCallbackTemplates", async function () {
    try {
       const data = await client.DescribeLiveCallbackTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteSubtitleTemplate", async function () {
    try {
       const data = await client.DeleteSubtitleTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopRecordTask", async function () {
    try {
       const data = await client.StopRecordTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveTimeShiftTemplate", async function () {
    try {
       const data = await client.ModifyLiveTimeShiftTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveStreamMonitor", async function () {
    try {
       const data = await client.CreateLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLivePadRule", async function () {
    try {
       const data = await client.CreateLivePadRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopLiveRecord", async function () {
    try {
       const data = await client.StopLiveRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAIGCTaskStatus", async function () {
    try {
       const data = await client.DescribeAIGCTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCaster", async function () {
    try {
       const data = await client.DeleteCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SendTemporaryScriptToAvatarRoom", async function () {
    try {
       const data = await client.SendTemporaryScriptToAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePadTemplate", async function () {
    try {
       const data = await client.DescribeLivePadTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeScreenShotSheetNumList", async function () {
    try {
       const data = await client.DescribeScreenShotSheetNumList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopLiveSubtitle", async function () {
    try {
       const data = await client.StopLiveSubtitle({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SendAvatarRealtimeCommand", async function () {
    try {
       const data = await client.SendAvatarRealtimeCommand({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAvatarEditingSwitchResult", async function () {
    try {
       const data = await client.DescribeAvatarEditingSwitchResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteRecordTask", async function () {
    try {
       const data = await client.DeleteRecordTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCustomDictTemplate", async function () {
    try {
       const data = await client.DeleteCustomDictTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteAuditImages", async function () {
    try {
       const data = await client.DeleteAuditImages({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLogDownloadList", async function () {
    try {
       const data = await client.DescribeLogDownloadList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.GenerateLiveAvatarScriptBroadcast", async function () {
    try {
       const data = await client.GenerateLiveAvatarScriptBroadcast({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTimeShiftTemplates", async function () {
    try {
       const data = await client.DescribeLiveTimeShiftTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveRecordRules", async function () {
    try {
       const data = await client.DescribeLiveRecordRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCasterOutputInfo", async function () {
    try {
       const data = await client.DeleteCasterOutputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveAvatarRoom", async function () {
    try {
       const data = await client.DeleteLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddCasterOutputInfo", async function () {
    try {
       const data = await client.AddCasterOutputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveXP2PDetailInfoList", async function () {
    try {
       const data = await client.DescribeLiveXP2PDetailInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDelayInfoList", async function () {
    try {
       const data = await client.DescribeLiveDelayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SwitchAvatarRealtimePrompt", async function () {
    try {
       const data = await client.SwitchAvatarRealtimePrompt({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTimeShiftRules", async function () {
    try {
       const data = await client.DescribeLiveTimeShiftRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveRecordRule", async function () {
    try {
       const data = await client.DeleteLiveRecordRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditImages", async function () {
    try {
       const data = await client.DescribeAuditImages({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLivePadRule", async function () {
    try {
       const data = await client.DeleteLivePadRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarBackgroundList", async function () {
    try {
       const data = await client.DescribeLiveAvatarBackgroundList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveCallbackRule", async function () {
    try {
       const data = await client.CreateLiveCallbackRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamPlayInfoList", async function () {
    try {
       const data = await client.DescribeStreamPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveAvatarScript", async function () {
    try {
       const data = await client.CreateLiveAvatarScript({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveAvatarCloneFigure", async function () {
    try {
       const data = await client.CreateLiveAvatarCloneFigure({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAuditRule", async function () {
    try {
       const data = await client.CreateAuditRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditGroupTag", async function () {
    try {
       const data = await client.DescribeAuditGroupTag({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTimeShiftBillInfoList", async function () {
    try {
       const data = await client.DescribeLiveTimeShiftBillInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamPublishedList", async function () {
    try {
       const data = await client.DescribeLiveStreamPublishedList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeScreenshotTask", async function () {
    try {
       const data = await client.DescribeScreenshotTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomain", async function () {
    try {
       const data = await client.DescribeLiveDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateVideoRedrawTask", async function () {
    try {
       const data = await client.CreateVideoRedrawTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SwitchCasterToEmergency", async function () {
    try {
       const data = await client.SwitchCasterToEmergency({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePushBandwidthAndFluxList", async function () {
    try {
       const data = await client.DescribePushBandwidthAndFluxList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CloseSourceStream", async function () {
    try {
       const data = await client.CloseSourceStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ResumeLiveStream", async function () {
    try {
       const data = await client.ResumeLiveStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCaster", async function () {
    try {
       const data = await client.ModifyCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveSmartEraseTemplate", async function () {
    try {
       const data = await client.ModifyLiveSmartEraseTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteScreenshotTask", async function () {
    try {
       const data = await client.DeleteScreenshotTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ForbidLiveStream", async function () {
    try {
       const data = await client.ForbidLiveStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterEmergencyStatus", async function () {
    try {
       const data = await client.DescribeCasterEmergencyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.AddLiveDomain", async function () {
    try {
       const data = await client.AddLiveDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyPullStreamStatus", async function () {
    try {
       const data = await client.ModifyPullStreamStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLivePadTemplate", async function () {
    try {
       const data = await client.DeleteLivePadTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTranscodeDetailInfo", async function () {
    try {
       const data = await client.DescribeLiveTranscodeDetailInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopAvatarRealtimeSession", async function () {
    try {
       const data = await client.StopAvatarRealtimeSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAuditImages", async function () {
    try {
       const data = await client.CreateAuditImages({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveAvatarRoom", async function () {
    try {
       const data = await client.CreateLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveDomainPlayInfoList", async function () {
    try {
       const data = await client.DescribeLiveDomainPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateAuditKeywords", async function () {
    try {
       const data = await client.CreateAuditKeywords({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCallbackRecordsList", async function () {
    try {
       const data = await client.DescribeCallbackRecordsList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopLivePadStream", async function () {
    try {
       const data = await client.StopLivePadStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveRecordRule", async function () {
    try {
       const data = await client.CreateLiveRecordRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLivePullStreamTask", async function () {
    try {
       const data = await client.CreateLivePullStreamTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTranscodeTemplates", async function () {
    try {
       const data = await client.DescribeLiveTranscodeTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopAvatarEditingLive", async function () {
    try {
       const data = await client.StopAvatarEditingLive({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyOriginStreamInfo", async function () {
    try {
       const data = await client.ModifyOriginStreamInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveRecordTemplate", async function () {
    try {
       const data = await client.CreateLiveRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteAuditKeywordLib", async function () {
    try {
       const data = await client.DeleteAuditKeywordLib({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCustomDictTemplates", async function () {
    try {
       const data = await client.DescribeCustomDictTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveCallbackRules", async function () {
    try {
       const data = await client.DescribeLiveCallbackRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeBillBandwidthAndFluxList", async function () {
    try {
       const data = await client.DescribeBillBandwidthAndFluxList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ForbidLiveDomain", async function () {
    try {
       const data = await client.ForbidLiveDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CopyLiveAvatarRoom", async function () {
    try {
       const data = await client.CopyLiveAvatarRoom({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveTranscodeRule", async function () {
    try {
       const data = await client.CreateLiveTranscodeRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.SwitchAvatarEditingScene", async function () {
    try {
       const data = await client.SwitchAvatarEditingScene({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveTimeShiftRule", async function () {
    try {
       const data = await client.DeleteLiveTimeShiftRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveSmartEraseTemplate", async function () {
    try {
       const data = await client.CreateLiveSmartEraseTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.RestartLivePullStreamTask", async function () {
    try {
       const data = await client.RestartLivePullStreamTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribePlayErrorCodeDetailInfoList", async function () {
    try {
       const data = await client.DescribePlayErrorCodeDetailInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateSceneVideoTask", async function () {
    try {
       const data = await client.CreateSceneVideoTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePadTemplates", async function () {
    try {
       const data = await client.DescribeLivePadTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarTimbreList", async function () {
    try {
       const data = await client.DescribeLiveAvatarTimbreList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLivePushAuthKey", async function () {
    try {
       const data = await client.ModifyLivePushAuthKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarTemporaryScriptList", async function () {
    try {
       const data = await client.DescribeLiveAvatarTemporaryScriptList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveWatermarkRules", async function () {
    try {
       const data = await client.DescribeLiveWatermarkRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePadRules", async function () {
    try {
       const data = await client.DescribeLivePadRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCasterInputInfo", async function () {
    try {
       const data = await client.DeleteCasterInputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveRecord", async function () {
    try {
       const data = await client.DeleteLiveRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamMonitorList", async function () {
    try {
       const data = await client.DescribeLiveStreamMonitorList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveSnapshotRule", async function () {
    try {
       const data = await client.CreateLiveSnapshotRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveTimeShiftTemplate", async function () {
    try {
       const data = await client.CreateLiveTimeShiftTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveSnapshotTemplate", async function () {
    try {
       const data = await client.ModifyLiveSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveStreamMonitor", async function () {
    try {
       const data = await client.DeleteLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditKeywords", async function () {
    try {
       const data = await client.DescribeAuditKeywords({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAuditRules", async function () {
    try {
       const data = await client.DescribeAuditRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePullStreamTasks", async function () {
    try {
       const data = await client.DescribeLivePullStreamTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StopCasterPgm", async function () {
    try {
       const data = await client.StopCasterPgm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeProIspPlaySumInfoList", async function () {
    try {
       const data = await client.DescribeProIspPlaySumInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeAllStreamPlayInfoList", async function () {
    try {
       const data = await client.DescribeAllStreamPlayInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveSnapshotTemplates", async function () {
    try {
       const data = await client.DescribeLiveSnapshotTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePlayAuthKey", async function () {
    try {
       const data = await client.DescribeLivePlayAuthKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateCasterPgmFromPvw", async function () {
    try {
       const data = await client.CreateCasterPgmFromPvw({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterTransitionTypes", async function () {
    try {
       const data = await client.DescribeCasterTransitionTypes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarRooms", async function () {
    try {
       const data = await client.DescribeLiveAvatarRooms({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterDisplayInfo", async function () {
    try {
       const data = await client.DescribeCasterDisplayInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyLiveStreamMonitor", async function () {
    try {
       const data = await client.ModifyLiveStreamMonitor({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateSubtitleTemplate", async function () {
    try {
       const data = await client.CreateSubtitleTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterUserStatus", async function () {
    try {
       const data = await client.DescribeCasterUserStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamState", async function () {
    try {
       const data = await client.DescribeLiveStreamState({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCasterInputInfos", async function () {
    try {
       const data = await client.DescribeCasterInputInfos({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveRecordTemplate", async function () {
    try {
       const data = await client.DeleteLiveRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CopyCaster", async function () {
    try {
       const data = await client.CopyCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCasterInputInfo", async function () {
    try {
       const data = await client.ModifyCasterInputInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCasterMarkPicInfo", async function () {
    try {
       const data = await client.DeleteCasterMarkPicInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteCasterMarkWordInfo", async function () {
    try {
       const data = await client.DeleteCasterMarkWordInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeBackupStreamList", async function () {
    try {
       const data = await client.DescribeBackupStreamList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.InsertTaskTemporaryFiles", async function () {
    try {
       const data = await client.InsertTaskTemporaryFiles({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveAvatarScript", async function () {
    try {
       const data = await client.DeleteLiveAvatarScript({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateRecordTask", async function () {
    try {
       const data = await client.CreateRecordTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveTranscodeTemplate", async function () {
    try {
       const data = await client.CreateLiveTranscodeTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteAuditRule", async function () {
    try {
       const data = await client.DeleteAuditRule({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveAvatarCloneFigureList", async function () {
    try {
       const data = await client.DescribeLiveAvatarCloneFigureList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveTranscodeRules", async function () {
    try {
       const data = await client.DescribeLiveTranscodeRules({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.EnableLiveDomain", async function () {
    try {
       const data = await client.EnableLiveDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CancelCommonMixStream", async function () {
    try {
       const data = await client.CancelCommonMixStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeStreamPackageIngestStatistics", async function () {
    try {
       const data = await client.DescribeStreamPackageIngestStatistics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCaster", async function () {
    try {
       const data = await client.DescribeCaster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeCustomDictTemplate", async function () {
    try {
       const data = await client.DescribeCustomDictTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeOriginWhiteIpList", async function () {
    try {
       const data = await client.DescribeOriginWhiteIpList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLivePackageInfo", async function () {
    try {
       const data = await client.DescribeLivePackageInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreatePullStreamConfig", async function () {
    try {
       const data = await client.CreatePullStreamConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ResumeDelayLiveStream", async function () {
    try {
       const data = await client.ResumeDelayLiveStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateLiveCloudEffect", async function () {
    try {
       const data = await client.CreateLiveCloudEffect({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeTranscodeTaskNum", async function () {
    try {
       const data = await client.DescribeTranscodeTaskNum({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DescribeLiveStreamPushInfoList", async function () {
    try {
       const data = await client.DescribeLiveStreamPushInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.StartLivePadStream", async function () {
    try {
       const data = await client.StartLivePadStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.CreateManagedRealtimeSession", async function () {
    try {
       const data = await client.CreateManagedRealtimeSession({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.ModifyCustomDictTemplate", async function () {
    try {
       const data = await client.ModifyCustomDictTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("live.v20180801.DeleteLiveSnapshotTemplate", async function () {
    try {
       const data = await client.DeleteLiveSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
