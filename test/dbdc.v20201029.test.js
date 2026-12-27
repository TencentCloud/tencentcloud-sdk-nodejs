
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.dbdc.v20201029.Client({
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
describe("dbdc.v20201029.test.js", function () {

it("dbdc.v20201029.DestroyDBCustomNode", async function () {
    try {
       const data = await client.DestroyDBCustomNode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomDisasterRecoverGroups", async function () {
    try {
       const data = await client.DescribeDBCustomDisasterRecoverGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomNodeAttributes", async function () {
    try {
       const data = await client.ModifyDBCustomNodeAttributes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.AddNodesToDBCustomCluster", async function () {
    try {
       const data = await client.AddNodesToDBCustomCluster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterResources", async function () {
    try {
       const data = await client.DescribeDBCustomClusterResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomNodeSecurityGroups", async function () {
    try {
       const data = await client.DescribeDBCustomNodeSecurityGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeInstanceDetail", async function () {
    try {
       const data = await client.DescribeInstanceDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomNodes", async function () {
    try {
       const data = await client.DescribeDBCustomNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomNodeSecurityGroups", async function () {
    try {
       const data = await client.ModifyDBCustomNodeSecurityGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeInstances", async function () {
    try {
       const data = await client.DescribeInstances({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.CreateDBCustomNodes", async function () {
    try {
       const data = await client.CreateDBCustomNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.AddDBCustomClusterContainerSubnets", async function () {
    try {
       const data = await client.AddDBCustomClusterContainerSubnets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomClusterAddon", async function () {
    try {
       const data = await client.ModifyDBCustomClusterAddon({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomImages", async function () {
    try {
       const data = await client.DescribeDBCustomImages({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterNodes", async function () {
    try {
       const data = await client.DescribeDBCustomClusterNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DestroyDBCustomCluster", async function () {
    try {
       const data = await client.DestroyDBCustomCluster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.StopDBCustomNodes", async function () {
    try {
       const data = await client.StopDBCustomNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomRegions", async function () {
    try {
       const data = await client.DescribeDBCustomRegions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterAddonConfig", async function () {
    try {
       const data = await client.DescribeDBCustomClusterAddonConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyInstanceName", async function () {
    try {
       const data = await client.ModifyInstanceName({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomNodeTypes", async function () {
    try {
       const data = await client.DescribeDBCustomNodeTypes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomClusterTags", async function () {
    try {
       const data = await client.ModifyDBCustomClusterTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBInstances", async function () {
    try {
       const data = await client.DescribeDBInstances({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.RenewDBCustomNode", async function () {
    try {
       const data = await client.RenewDBCustomNode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomNodesDisasterRecoverGroup", async function () {
    try {
       const data = await client.ModifyDBCustomNodesDisasterRecoverGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterDetail", async function () {
    try {
       const data = await client.DescribeDBCustomClusterDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.IsolateDBCustomNode", async function () {
    try {
       const data = await client.IsolateDBCustomNode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.CreateDBCustomCluster", async function () {
    try {
       const data = await client.CreateDBCustomCluster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DeleteDBCustomDisasterRecoverGroups", async function () {
    try {
       const data = await client.DeleteDBCustomDisasterRecoverGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomClusterAttributes", async function () {
    try {
       const data = await client.ModifyDBCustomClusterAttributes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeInstanceList", async function () {
    try {
       const data = await client.DescribeInstanceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DeleteDBCustomNodesDisasterRecoverGroup", async function () {
    try {
       const data = await client.DeleteDBCustomNodesDisasterRecoverGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.RebootDBCustomNodes", async function () {
    try {
       const data = await client.RebootDBCustomNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomAddons", async function () {
    try {
       const data = await client.DescribeDBCustomAddons({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.RemoveNodesFromDBCustomCluster", async function () {
    try {
       const data = await client.RemoveNodesFromDBCustomCluster({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomNodeType", async function () {
    try {
       const data = await client.ModifyDBCustomNodeType({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomDisasterRecoverGroupTags", async function () {
    try {
       const data = await client.ModifyDBCustomDisasterRecoverGroupTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ResizeDBCustomNodeDisk", async function () {
    try {
       const data = await client.ResizeDBCustomNodeDisk({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterNodeConfig", async function () {
    try {
       const data = await client.DescribeDBCustomClusterNodeConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomDisasterRecoverGroupAttribute", async function () {
    try {
       const data = await client.ModifyDBCustomDisasterRecoverGroupAttribute({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterKubeconfig", async function () {
    try {
       const data = await client.DescribeDBCustomClusterKubeconfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ResetDBCustomNode", async function () {
    try {
       const data = await client.ResetDBCustomNode({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeHostList", async function () {
    try {
       const data = await client.DescribeHostList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomZones", async function () {
    try {
       const data = await client.DescribeDBCustomZones({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterNodeResources", async function () {
    try {
       const data = await client.DescribeDBCustomClusterNodeResources({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusterAddons", async function () {
    try {
       const data = await client.DescribeDBCustomClusterAddons({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.CreateDBCustomDisasterRecoverGroup", async function () {
    try {
       const data = await client.CreateDBCustomDisasterRecoverGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomClusterNodeConfig", async function () {
    try {
       const data = await client.ModifyDBCustomClusterNodeConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomDisasterRecoverGroupQuota", async function () {
    try {
       const data = await client.DescribeDBCustomDisasterRecoverGroupQuota({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomTaskStatus", async function () {
    try {
       const data = await client.DescribeDBCustomTaskStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.CheckRoleAuthorized", async function () {
    try {
       const data = await client.CheckRoleAuthorized({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.ModifyDBCustomNodeTags", async function () {
    try {
       const data = await client.ModifyDBCustomNodeTags({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.StartDBCustomNodes", async function () {
    try {
       const data = await client.StartDBCustomNodes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("dbdc.v20201029.DescribeDBCustomClusters", async function () {
    try {
       const data = await client.DescribeDBCustomClusters({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
