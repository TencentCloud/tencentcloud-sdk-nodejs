
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.ioa.v20220601.Client({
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
describe("ioa.v20220601.test.js", function () {

it("ioa.v20220601.DescribeAggrSoftDeviceList", async function () {
    try {
       const data = await client.DescribeAggrSoftDeviceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeCompanyDirectoryConfig", async function () {
    try {
       const data = await client.DescribeCompanyDirectoryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.GrantResourcesByAccounts", async function () {
    try {
       const data = await client.GrantResourcesByAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteDeviceVirtualGroup", async function () {
    try {
       const data = await client.DeleteDeviceVirtualGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ExportDeviceDownloadTask", async function () {
    try {
       const data = await client.ExportDeviceDownloadTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyDeliveryServer", async function () {
    try {
       const data = await client.ModifyDeliveryServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateDeviceTask", async function () {
    try {
       const data = await client.CreateDeviceTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeSoftwareInformation", async function () {
    try {
       const data = await client.DescribeSoftwareInformation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteBusinessResource", async function () {
    try {
       const data = await client.DeleteBusinessResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeResourceGrantedAccountGroups", async function () {
    try {
       const data = await client.DescribeResourceGrantedAccountGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateDLPFileDetectTask", async function () {
    try {
       const data = await client.CreateDLPFileDetectTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.BindVirtualAccounts", async function () {
    try {
       const data = await client.BindVirtualAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyCompanyDirectoryConfig", async function () {
    try {
       const data = await client.ModifyCompanyDirectoryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateCompanyDirectoryConfig", async function () {
    try {
       const data = await client.CreateCompanyDirectoryConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyDeliveryStrategy", async function () {
    try {
       const data = await client.ModifyDeliveryStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateDeviceVirtualGroup", async function () {
    try {
       const data = await client.CreateDeviceVirtualGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDLPFileDetectTaskResult", async function () {
    try {
       const data = await client.DescribeDLPFileDetectTaskResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeProfileFieldsMenu", async function () {
    try {
       const data = await client.DescribeProfileFieldsMenu({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeliveryStrategy", async function () {
    try {
       const data = await client.DescribeDeliveryStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteAccountGroup", async function () {
    try {
       const data = await client.DeleteAccountGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.UnbindVirtualAccounts", async function () {
    try {
       const data = await client.UnbindVirtualAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ExportSoftwareInformationList", async function () {
    try {
       const data = await client.ExportSoftwareInformationList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateDLPFileDetectionTask", async function () {
    try {
       const data = await client.CreateDLPFileDetectionTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyINacNetDevConfig", async function () {
    try {
       const data = await client.ModifyINacNetDevConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreatePrivilegeCode", async function () {
    try {
       const data = await client.CreatePrivilegeCode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeVirtualAccounts", async function () {
    try {
       const data = await client.DescribeVirtualAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeRootAccountGroup", async function () {
    try {
       const data = await client.DescribeRootAccountGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDLPFileDetectResult", async function () {
    try {
       const data = await client.DescribeDLPFileDetectResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeResourceGrantedAccounts", async function () {
    try {
       const data = await client.DescribeResourceGrantedAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeAggrSoftCategorySoftList", async function () {
    try {
       const data = await client.DescribeAggrSoftCategorySoftList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDLPEdgeNodes", async function () {
    try {
       const data = await client.DescribeDLPEdgeNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.BindBusinessResourceConnectorGroup", async function () {
    try {
       const data = await client.BindBusinessResourceConnectorGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteDeliveryStrategy", async function () {
    try {
       const data = await client.DeleteDeliveryStrategy({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeAccountVirtualGroups", async function () {
    try {
       const data = await client.DescribeAccountVirtualGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDirectAccountGroupResources", async function () {
    try {
       const data = await client.DescribeDirectAccountGroupResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.GrantResourcesByAccountGroups", async function () {
    try {
       const data = await client.GrantResourcesByAccountGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateINacNetDev", async function () {
    try {
       const data = await client.CreateINacNetDev({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.CreateBusinessResource", async function () {
    try {
       const data = await client.CreateBusinessResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeAggrSoftDetail", async function () {
    try {
       const data = await client.DescribeAggrSoftDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceInfo", async function () {
    try {
       const data = await client.DescribeDeviceInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribePublicEncryptKey", async function () {
    try {
       const data = await client.DescribePublicEncryptKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceHardwareInfoList", async function () {
    try {
       const data = await client.DescribeDeviceHardwareInfoList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteDeliveryServer", async function () {
    try {
       const data = await client.DeleteDeliveryServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceSecurityInfo", async function () {
    try {
       const data = await client.DescribeDeviceSecurityInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeAccountGroups", async function () {
    try {
       const data = await client.DescribeAccountGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceDetailList", async function () {
    try {
       const data = await client.DescribeDeviceDetailList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyDeviceTrustStatus", async function () {
    try {
       const data = await client.ModifyDeviceTrustStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeliveryServer", async function () {
    try {
       const data = await client.DescribeDeliveryServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeLocalAccounts", async function () {
    try {
       const data = await client.DescribeLocalAccounts({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyBusinessResource", async function () {
    try {
       const data = await client.ModifyBusinessResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDLPEdgeNodeGroups", async function () {
    try {
       const data = await client.DescribeDLPEdgeNodeGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteAccountGroupResources", async function () {
    try {
       const data = await client.DeleteAccountGroupResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDevices", async function () {
    try {
       const data = await client.DescribeDevices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceVirtualGroups", async function () {
    try {
       const data = await client.DescribeDeviceVirtualGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.GrantResourcesByVirtualGroups", async function () {
    try {
       const data = await client.GrantResourcesByVirtualGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeSoftCensusListByDevice", async function () {
    try {
       const data = await client.DescribeSoftCensusListByDevice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeDeviceChildGroups", async function () {
    try {
       const data = await client.DescribeDeviceChildGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DeleteINacNetDev", async function () {
    try {
       const data = await client.DeleteINacNetDev({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.ModifyVirtualDeviceGroups", async function () {
    try {
       const data = await client.ModifyVirtualDeviceGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeBusinessResources", async function () {
    try {
       const data = await client.DescribeBusinessResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeINacNetDeviceList", async function () {
    try {
       const data = await client.DescribeINacNetDeviceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeResourceGrantedVirtualGroups", async function () {
    try {
       const data = await client.DescribeResourceGrantedVirtualGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ioa.v20220601.DescribeVirtualDevices", async function () {
    try {
       const data = await client.DescribeVirtualDevices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
