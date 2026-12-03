
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.iss.v20230517.Client({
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
describe("iss.v20230517.test.js", function () {

it("iss.v20230517.ListVLPlans", async function () {
    try {
       const data = await client.ListVLPlans({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordRetrieveTasks", async function () {
    try {
       const data = await client.ListRecordRetrieveTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordPlans", async function () {
    try {
       const data = await client.ListRecordPlans({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CreateVideoSnapshotConfig", async function () {
    try {
       const data = await client.CreateVideoSnapshotConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateOrganization", async function () {
    try {
       const data = await client.UpdateOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListOrganizationChannels", async function () {
    try {
       const data = await client.ListOrganizationChannels({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchAddVideoSnapshotConfigChannel", async function () {
    try {
       const data = await client.BatchAddVideoSnapshotConfigChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeDomain", async function () {
    try {
       const data = await client.DescribeDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteRecordBackupTemplate", async function () {
    try {
       const data = await client.DeleteRecordBackupTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.RefreshDeviceChannel", async function () {
    try {
       const data = await client.RefreshDeviceChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListVideoSnapshotResult", async function () {
    try {
       const data = await client.ListVideoSnapshotResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlDeviceSnapshot", async function () {
    try {
       const data = await client.ControlDeviceSnapshot({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchAssignVLPlanChannels", async function () {
    try {
       const data = await client.BatchAssignVLPlanChannels({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteRecordPlan", async function () {
    try {
       const data = await client.DeleteRecordPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlDevicePTZ", async function () {
    try {
       const data = await client.ControlDevicePTZ({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordBackupPlanDevices", async function () {
    try {
       const data = await client.ListRecordBackupPlanDevices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListTasks", async function () {
    try {
       const data = await client.ListTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddStreamAuth", async function () {
    try {
       const data = await client.AddStreamAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteRecordBackupPlan", async function () {
    try {
       const data = await client.DeleteRecordBackupPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.PlayRecord", async function () {
    try {
       const data = await client.PlayRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateRecordTemplate", async function () {
    try {
       const data = await client.UpdateRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteRecordTemplate", async function () {
    try {
       const data = await client.DeleteRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateDeviceStatus", async function () {
    try {
       const data = await client.UpdateDeviceStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddRecordRetrieveTask", async function () {
    try {
       const data = await client.AddRecordRetrieveTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVLPlan", async function () {
    try {
       const data = await client.DescribeVLPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeDomainRegion", async function () {
    try {
       const data = await client.DescribeDomainRegion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordBackupTemplates", async function () {
    try {
       const data = await client.ListRecordBackupTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordBackupTemplate", async function () {
    try {
       const data = await client.DescribeRecordBackupTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeUserDeviceList", async function () {
    try {
       const data = await client.DescribeUserDeviceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVideoBitRate", async function () {
    try {
       const data = await client.DescribeVideoBitRate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CreateVideoDownloadTask", async function () {
    try {
       const data = await client.CreateVideoDownloadTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteVLTemplate", async function () {
    try {
       const data = await client.DeleteVLTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordBackupPlan", async function () {
    try {
       const data = await client.DescribeRecordBackupPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordRetrieveTask", async function () {
    try {
       const data = await client.DescribeRecordRetrieveTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlCloudRecord", async function () {
    try {
       const data = await client.ControlCloudRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListDeviceSnapshots", async function () {
    try {
       const data = await client.ListDeviceSnapshots({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeTask", async function () {
    try {
       const data = await client.DescribeTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateDeviceOrganization", async function () {
    try {
       const data = await client.UpdateDeviceOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordPlanDevices", async function () {
    try {
       const data = await client.ListRecordPlanDevices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVideoDownloadUrl", async function () {
    try {
       const data = await client.DescribeVideoDownloadUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchOperateDevice", async function () {
    try {
       const data = await client.BatchOperateDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeStreamAuth", async function () {
    try {
       const data = await client.DescribeStreamAuth({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddRecordTemplate", async function () {
    try {
       const data = await client.AddRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListOrganizationChannelNumbers", async function () {
    try {
       const data = await client.ListOrganizationChannelNumbers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListDevices", async function () {
    try {
       const data = await client.ListDevices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordTemplate", async function () {
    try {
       const data = await client.DescribeRecordTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordFile", async function () {
    try {
       const data = await client.DescribeRecordFile({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVLPlanResult", async function () {
    try {
       const data = await client.DescribeVLPlanResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListVLTemplates", async function () {
    try {
       const data = await client.ListVLTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteDomain", async function () {
    try {
       const data = await client.DeleteDomain({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CreateVLTemplate", async function () {
    try {
       const data = await client.CreateVLTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateUserDevice", async function () {
    try {
       const data = await client.UpdateUserDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeDeviceChannel", async function () {
    try {
       const data = await client.DescribeDeviceChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteVideoSnapshotConfig", async function () {
    try {
       const data = await client.DeleteVideoSnapshotConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordBackupPlans", async function () {
    try {
       const data = await client.ListRecordBackupPlans({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeGBDeviceAddr", async function () {
    try {
       const data = await client.DescribeGBDeviceAddr({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddOrganization", async function () {
    try {
       const data = await client.AddOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeDevicePreset", async function () {
    try {
       const data = await client.DescribeDevicePreset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchDeleteVideoDownloadTask", async function () {
    try {
       const data = await client.BatchDeleteVideoDownloadTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListSubTasks", async function () {
    try {
       const data = await client.ListSubTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeUserDevice", async function () {
    try {
       const data = await client.DescribeUserDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CreateVideoSnapshotTemplate", async function () {
    try {
       const data = await client.CreateVideoSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVideoSnapshotTemplate", async function () {
    try {
       const data = await client.DescribeVideoSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordPlanChannels", async function () {
    try {
       const data = await client.ListRecordPlanChannels({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddUserDevice", async function () {
    try {
       const data = await client.AddUserDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteTask", async function () {
    try {
       const data = await client.DeleteTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteOrganization", async function () {
    try {
       const data = await client.DeleteOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordPlaybackUrl", async function () {
    try {
       const data = await client.DescribeRecordPlaybackUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordPlan", async function () {
    try {
       const data = await client.DescribeRecordPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ModifyVLPlan", async function () {
    try {
       const data = await client.ModifyVLPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeOrganization", async function () {
    try {
       const data = await client.DescribeOrganization({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ModifyVideoSnapshotConfig", async function () {
    try {
       const data = await client.ModifyVideoSnapshotConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlDeviceStream", async function () {
    try {
       const data = await client.ControlDeviceStream({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteVLPlan", async function () {
    try {
       const data = await client.DeleteVLPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeRecordSlice", async function () {
    try {
       const data = await client.DescribeRecordSlice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.SetForbidPlayChannels", async function () {
    try {
       const data = await client.SetForbidPlayChannels({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddRecordBackupTemplate", async function () {
    try {
       const data = await client.AddRecordBackupTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateRecordPlan", async function () {
    try {
       const data = await client.UpdateRecordPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteUserDevice", async function () {
    try {
       const data = await client.DeleteUserDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVLTemplate", async function () {
    try {
       const data = await client.DescribeVLTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchGetVideoSnapshotImageUrl", async function () {
    try {
       const data = await client.BatchGetVideoSnapshotImageUrl({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListVideoDownloadTask", async function () {
    try {
       const data = await client.ListVideoDownloadTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeDeviceRegion", async function () {
    try {
       const data = await client.DescribeDeviceRegion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListRecordTemplates", async function () {
    try {
       const data = await client.ListRecordTemplates({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteVideoSnapshotTemplate", async function () {
    try {
       const data = await client.DeleteVideoSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeCNAME", async function () {
    try {
       const data = await client.DescribeCNAME({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DescribeVideoSnapshotConfig", async function () {
    try {
       const data = await client.DescribeVideoSnapshotConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListVideoSnapshotTemplate", async function () {
    try {
       const data = await client.ListVideoSnapshotTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlDevicePreset", async function () {
    try {
       const data = await client.ControlDevicePreset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CallISAPI", async function () {
    try {
       const data = await client.CallISAPI({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddRecordPlan", async function () {
    try {
       const data = await client.AddRecordPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateRecordBackupPlan", async function () {
    try {
       const data = await client.UpdateRecordBackupPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlRecord", async function () {
    try {
       const data = await client.ControlRecord({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.BatchGetVLPlanSourceFileURL", async function () {
    try {
       const data = await client.BatchGetVLPlanSourceFileURL({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.QueryForbidPlayChannelList", async function () {
    try {
       const data = await client.QueryForbidPlayChannelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.UpdateRecordBackupTemplate", async function () {
    try {
       const data = await client.UpdateRecordBackupTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.CreateVLPlan", async function () {
    try {
       const data = await client.CreateVLPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.DeleteRecordRetrieveTask", async function () {
    try {
       const data = await client.DeleteRecordRetrieveTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.AddRecordBackupPlan", async function () {
    try {
       const data = await client.AddRecordBackupPlan({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ControlRecordTimeline", async function () {
    try {
       const data = await client.ControlRecordTimeline({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("iss.v20230517.ListVLPlanResults", async function () {
    try {
       const data = await client.ListVLPlanResults({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
