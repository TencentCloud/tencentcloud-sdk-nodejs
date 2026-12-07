
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.cls.v20201016.Client({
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
describe("cls.v20201016.test.js", function () {

it("cls.v20201016.DescribeTopicMetricConfigs", async function () {
    try {
       const data = await client.DescribeTopicMetricConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateKafkaRecharge", async function () {
    try {
       const data = await client.CreateKafkaRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteResourceGraphProductIngestTask", async function () {
    try {
       const data = await client.DeleteResourceGraphProductIngestTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.OpenClawService", async function () {
    try {
       const data = await client.OpenClawService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeExports", async function () {
    try {
       const data = await client.DescribeExports({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyNetworkApplication", async function () {
    try {
       const data = await client.ModifyNetworkApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyHostMetricConfig", async function () {
    try {
       const data = await client.ModifyHostMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.GetAlarmLog", async function () {
    try {
       const data = await client.GetAlarmLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConsumerGroup", async function () {
    try {
       const data = await client.CreateConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateIndex", async function () {
    try {
       const data = await client.CreateIndex({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.GetClsService", async function () {
    try {
       const data = await client.GetClsService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphEntities", async function () {
    try {
       const data = await client.DescribeResourceGraphEntities({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAlarmNotices", async function () {
    try {
       const data = await client.DescribeAlarmNotices({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.QueryMetric", async function () {
    try {
       const data = await client.QueryMetric({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyDlcDeliver", async function () {
    try {
       const data = await client.ModifyDlcDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConsumerGroup", async function () {
    try {
       const data = await client.DeleteConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConfigs", async function () {
    try {
       const data = await client.DescribeConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateDeliverCloudFunction", async function () {
    try {
       const data = await client.CreateDeliverCloudFunction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeS3Recharges", async function () {
    try {
       const data = await client.DescribeS3Recharges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteLogset", async function () {
    try {
       const data = await client.DeleteLogset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConfigFromMachineGroup", async function () {
    try {
       const data = await client.DeleteConfigFromMachineGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteDataTransform", async function () {
    try {
       const data = await client.DeleteDataTransform({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConfigExtra", async function () {
    try {
       const data = await client.DeleteConfigExtra({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteResourceGraph", async function () {
    try {
       const data = await client.DeleteResourceGraph({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.OpenClsService", async function () {
    try {
       const data = await client.OpenClsService({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeEsRecharges", async function () {
    try {
       const data = await client.DescribeEsRecharges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteLog", async function () {
    try {
       const data = await client.DeleteLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateTopic", async function () {
    try {
       const data = await client.CreateTopic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeCloudProductLogTasks", async function () {
    try {
       const data = await client.DescribeCloudProductLogTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeHostMetricConfigs", async function () {
    try {
       const data = await client.DescribeHostMetricConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateMetricSubscribe", async function () {
    try {
       const data = await client.CreateMetricSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaConsumerPreview", async function () {
    try {
       const data = await client.DescribeKafkaConsumerPreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeClusterMetricConfigs", async function () {
    try {
       const data = await client.DescribeClusterMetricConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateSearchView", async function () {
    try {
       const data = await client.CreateSearchView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.RetryResourceGraph", async function () {
    try {
       const data = await client.RetryResourceGraph({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphDetail", async function () {
    try {
       const data = await client.DescribeResourceGraphDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAlertRecordHistory", async function () {
    try {
       const data = await client.DescribeAlertRecordHistory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteKafkaRecharge", async function () {
    try {
       const data = await client.DeleteKafkaRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConfig", async function () {
    try {
       const data = await client.CreateConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeDlcDelivers", async function () {
    try {
       const data = await client.DescribeDlcDelivers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeTopics", async function () {
    try {
       const data = await client.DescribeTopics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyS3Recharge", async function () {
    try {
       const data = await client.ModifyS3Recharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CancelRebuildIndexTask", async function () {
    try {
       const data = await client.CancelRebuildIndexTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.EstimateRebuildIndexTask", async function () {
    try {
       const data = await client.EstimateRebuildIndexTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeSplunkPreview", async function () {
    try {
       const data = await client.DescribeSplunkPreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateCloudProductLogCollection", async function () {
    try {
       const data = await client.CreateCloudProductLogCollection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateCosRecharge", async function () {
    try {
       const data = await client.CreateCosRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.MergePartition", async function () {
    try {
       const data = await client.MergePartition({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphIngestTaskFailureDetail", async function () {
    try {
       const data = await client.DescribeResourceGraphIngestTaskFailureDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteHostMetricConfig", async function () {
    try {
       const data = await client.DeleteHostMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteScheduledSql", async function () {
    try {
       const data = await client.DeleteScheduledSql({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateExport", async function () {
    try {
       const data = await client.CreateExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CloseKafkaConsumer", async function () {
    try {
       const data = await client.CloseKafkaConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeClusterBaseMetricConfigs", async function () {
    try {
       const data = await client.DescribeClusterBaseMetricConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsumerOffsets", async function () {
    try {
       const data = await client.DescribeConsumerOffsets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeNetworkApplicationDetail", async function () {
    try {
       const data = await client.DescribeNetworkApplicationDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphProductIngestTaskList", async function () {
    try {
       const data = await client.DescribeResourceGraphProductIngestTaskList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyMetricSubscribe", async function () {
    try {
       const data = await client.ModifyMetricSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyResourceGraphProductIngestTask", async function () {
    try {
       const data = await client.ModifyResourceGraphProductIngestTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateDlcDeliver", async function () {
    try {
       const data = await client.CreateDlcDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SearchCosRechargeInfo", async function () {
    try {
       const data = await client.SearchCosRechargeInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyIndex", async function () {
    try {
       const data = await client.ModifyIndex({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeSearchViews", async function () {
    try {
       const data = await client.DescribeSearchViews({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyCloudProductLogCollection", async function () {
    try {
       const data = await client.ModifyCloudProductLogCollection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateAlarmShield", async function () {
    try {
       const data = await client.CreateAlarmShield({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteMetricSubscribe", async function () {
    try {
       const data = await client.DeleteMetricSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateResourceGraph", async function () {
    try {
       const data = await client.CreateResourceGraph({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyEsRecharge", async function () {
    try {
       const data = await client.ModifyEsRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyCLSDeliverTask", async function () {
    try {
       const data = await client.ModifyCLSDeliverTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteDlcDeliver", async function () {
    try {
       const data = await client.DeleteDlcDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteCloudProductLogCollection", async function () {
    try {
       const data = await client.DeleteCloudProductLogCollection({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMetricSubscribePreview", async function () {
    try {
       const data = await client.DescribeMetricSubscribePreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeEsRechargePreview", async function () {
    try {
       const data = await client.DescribeEsRechargePreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateShipper", async function () {
    try {
       const data = await client.CreateShipper({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteAgentApplication", async function () {
    try {
       const data = await client.DeleteAgentApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphEntityDetail", async function () {
    try {
       const data = await client.DescribeResourceGraphEntityDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConsumer", async function () {
    try {
       const data = await client.DeleteConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsumerPreview", async function () {
    try {
       const data = await client.DescribeConsumerPreview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteMachineGroup", async function () {
    try {
       const data = await client.DeleteMachineGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteEsRecharge", async function () {
    try {
       const data = await client.DeleteEsRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphProductIngestTaskDetail", async function () {
    try {
       const data = await client.DescribeResourceGraphProductIngestTaskDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SendConsumerHeartbeat", async function () {
    try {
       const data = await client.SendConsumerHeartbeat({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteCosRecharge", async function () {
    try {
       const data = await client.DeleteCosRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaConsumerGroupList", async function () {
    try {
       const data = await client.DescribeKafkaConsumerGroupList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifySplunkDeliver", async function () {
    try {
       const data = await client.ModifySplunkDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaRecharges", async function () {
    try {
       const data = await client.DescribeKafkaRecharges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteRemoteWriteTask", async function () {
    try {
       const data = await client.DeleteRemoteWriteTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAlarms", async function () {
    try {
       const data = await client.DescribeAlarms({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphs", async function () {
    try {
       const data = await client.DescribeResourceGraphs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeCosRecharges", async function () {
    try {
       const data = await client.DescribeCosRecharges({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ApplyConfigToMachineGroup", async function () {
    try {
       const data = await client.ApplyConfigToMachineGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateDashboard", async function () {
    try {
       const data = await client.CreateDashboard({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteAlarmShield", async function () {
    try {
       const data = await client.DeleteAlarmShield({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMetricCorrectDimension", async function () {
    try {
       const data = await client.DescribeMetricCorrectDimension({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeLogHistogram", async function () {
    try {
       const data = await client.DescribeLogHistogram({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyAlarmNotice", async function () {
    try {
       const data = await client.ModifyAlarmNotice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteSearchView", async function () {
    try {
       const data = await client.DeleteSearchView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.OpenKafkaConsumer", async function () {
    try {
       const data = await client.OpenKafkaConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateApiKey", async function () {
    try {
       const data = await client.CreateApiKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteDashboard", async function () {
    try {
       const data = await client.DeleteDashboard({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyResourceGraph", async function () {
    try {
       const data = await client.ModifyResourceGraph({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyDashboardSubscribe", async function () {
    try {
       const data = await client.ModifyDashboardSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyDashboard", async function () {
    try {
       const data = await client.ModifyDashboard({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateNetworkApplication", async function () {
    try {
       const data = await client.CreateNetworkApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteWebCallback", async function () {
    try {
       const data = await client.DeleteWebCallback({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeSplunkDelivers", async function () {
    try {
       const data = await client.DescribeSplunkDelivers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.PreviewKafkaRecharge", async function () {
    try {
       const data = await client.PreviewKafkaRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteSplunkDeliver", async function () {
    try {
       const data = await client.DeleteSplunkDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConfigExtra", async function () {
    try {
       const data = await client.ModifyConfigExtra({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsoles", async function () {
    try {
       const data = await client.DescribeConsoles({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SearchDashboardSubscribe", async function () {
    try {
       const data = await client.SearchDashboardSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConfigExtra", async function () {
    try {
       const data = await client.CreateConfigExtra({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateHostMetricConfig", async function () {
    try {
       const data = await client.CreateHostMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyKafkaConsumer", async function () {
    try {
       const data = await client.ModifyKafkaConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeRebuildIndexTasks", async function () {
    try {
       const data = await client.DescribeRebuildIndexTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConfig", async function () {
    try {
       const data = await client.ModifyConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteApiKey", async function () {
    try {
       const data = await client.DeleteApiKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateResourceGraphProductIngestTask", async function () {
    try {
       const data = await client.CreateResourceGraphProductIngestTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyScheduledSql", async function () {
    try {
       const data = await client.ModifyScheduledSql({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteRecordingRuleTask", async function () {
    try {
       const data = await client.DeleteRecordingRuleTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateMachineGroup", async function () {
    try {
       const data = await client.CreateMachineGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteMachineGroupInfo", async function () {
    try {
       const data = await client.DeleteMachineGroupInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsoleSharingList", async function () {
    try {
       const data = await client.DescribeConsoleSharingList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CommitConsumerOffsets", async function () {
    try {
       const data = await client.CommitConsumerOffsets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphFailureDetail", async function () {
    try {
       const data = await client.DescribeResourceGraphFailureDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConsoleSharing", async function () {
    try {
       const data = await client.CreateConsoleSharing({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeLogsets", async function () {
    try {
       const data = await client.DescribeLogsets({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateDashboardSubscribe", async function () {
    try {
       const data = await client.CreateDashboardSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeTopicBaseMetricConfigs", async function () {
    try {
       const data = await client.DescribeTopicBaseMetricConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyNoticeContent", async function () {
    try {
       const data = await client.ModifyNoticeContent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateRemoteWriteTask", async function () {
    try {
       const data = await client.CreateRemoteWriteTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeIndex", async function () {
    try {
       const data = await client.DescribeIndex({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateRecordingRuleYamlTask", async function () {
    try {
       const data = await client.CreateRecordingRuleYamlTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConsole", async function () {
    try {
       const data = await client.DeleteConsole({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyKafkaRecharge", async function () {
    try {
       const data = await client.ModifyKafkaRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeWebCallbacks", async function () {
    try {
       const data = await client.DescribeWebCallbacks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyResourceGraphEntityTopicsRelation", async function () {
    try {
       const data = await client.ModifyResourceGraphEntityTopicsRelation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeApiKeys", async function () {
    try {
       const data = await client.DescribeApiKeys({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateAlarmNotice", async function () {
    try {
       const data = await client.CreateAlarmNotice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConsumerGroup", async function () {
    try {
       const data = await client.ModifyConsumerGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteDashboardSubscribe", async function () {
    try {
       const data = await client.DeleteDashboardSubscribe({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteCLSDeliverTask", async function () {
    try {
       const data = await client.DeleteCLSDeliverTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateRebuildIndexTask", async function () {
    try {
       const data = await client.CreateRebuildIndexTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SearchLog", async function () {
    try {
       const data = await client.SearchLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyTopic", async function () {
    try {
       const data = await client.ModifyTopic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteMetricConfig", async function () {
    try {
       const data = await client.DeleteMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateSplunkDeliver", async function () {
    try {
       const data = await client.CreateSplunkDeliver({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphTkeClusterStatus", async function () {
    try {
       const data = await client.DescribeResourceGraphTkeClusterStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateDataTransform", async function () {
    try {
       const data = await client.CreateDataTransform({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.AddMachineGroupInfo", async function () {
    try {
       const data = await client.AddMachineGroupInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteNoticeContent", async function () {
    try {
       const data = await client.DeleteNoticeContent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConsoleSharing", async function () {
    try {
       const data = await client.DeleteConsoleSharing({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteIndex", async function () {
    try {
       const data = await client.DeleteIndex({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribePartitions", async function () {
    try {
       const data = await client.DescribePartitions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateLogset", async function () {
    try {
       const data = await client.CreateLogset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyDataTransform", async function () {
    try {
       const data = await client.ModifyDataTransform({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CheckFunction", async function () {
    try {
       const data = await client.CheckFunction({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConsole", async function () {
    try {
       const data = await client.ModifyConsole({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeRecordingRuleYamlTask", async function () {
    try {
       const data = await client.DescribeRecordingRuleYamlTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConsumer", async function () {
    try {
       const data = await client.ModifyConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeNetworkApplications", async function () {
    try {
       const data = await client.DescribeNetworkApplications({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyRecordingRuleTask", async function () {
    try {
       const data = await client.ModifyRecordingRuleTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAgentConfigs", async function () {
    try {
       const data = await client.DescribeAgentConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteShipper", async function () {
    try {
       const data = await client.DeleteShipper({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyWebCallback", async function () {
    try {
       const data = await client.ModifyWebCallback({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyShipper", async function () {
    try {
       const data = await client.ModifyShipper({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SearchS3RechargeInfo", async function () {
    try {
       const data = await client.SearchS3RechargeInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateWebCallback", async function () {
    try {
       const data = await client.CreateWebCallback({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.QueryRangeMetric", async function () {
    try {
       const data = await client.QueryRangeMetric({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeApiKey", async function () {
    try {
       const data = await client.DescribeApiKey({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConfigMachineGroups", async function () {
    try {
       const data = await client.DescribeConfigMachineGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateS3Recharge", async function () {
    try {
       const data = await client.CreateS3Recharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyLog", async function () {
    try {
       const data = await client.ModifyLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteExport", async function () {
    try {
       const data = await client.DeleteExport({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ChatCompletions", async function () {
    try {
       const data = await client.ChatCompletions({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.SplitPartition", async function () {
    try {
       const data = await client.SplitPartition({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeDataTransformInfo", async function () {
    try {
       const data = await client.DescribeDataTransformInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMachineGroups", async function () {
    try {
       const data = await client.DescribeMachineGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConsumer", async function () {
    try {
       const data = await client.CreateConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateRecordingRuleTask", async function () {
    try {
       const data = await client.CreateRecordingRuleTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeRecordingRuleTask", async function () {
    try {
       const data = await client.DescribeRecordingRuleTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeDashboardSubscribes", async function () {
    try {
       const data = await client.DescribeDashboardSubscribes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateEsRecharge", async function () {
    try {
       const data = await client.CreateEsRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeShipperTasks", async function () {
    try {
       const data = await client.DescribeShipperTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteS3Recharge", async function () {
    try {
       const data = await client.DeleteS3Recharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyMachineGroup", async function () {
    try {
       const data = await client.ModifyMachineGroup({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsumerGroups", async function () {
    try {
       const data = await client.DescribeConsumerGroups({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaConsumerTopics", async function () {
    try {
       const data = await client.DescribeKafkaConsumerTopics({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteRecordingRuleYamlTask", async function () {
    try {
       const data = await client.DeleteRecordingRuleYamlTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyAlarmShield", async function () {
    try {
       const data = await client.ModifyAlarmShield({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeScheduledSqlInfo", async function () {
    try {
       const data = await client.DescribeScheduledSqlInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteConfig", async function () {
    try {
       const data = await client.DeleteConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConfigExtras", async function () {
    try {
       const data = await client.DescribeConfigExtras({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CheckRechargeKafkaServer", async function () {
    try {
       const data = await client.CheckRechargeKafkaServer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.RetryResourceGraphProductIngestTask", async function () {
    try {
       const data = await client.RetryResourceGraphProductIngestTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyRecordingRuleYamlTask", async function () {
    try {
       const data = await client.ModifyRecordingRuleYamlTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyAlarm", async function () {
    try {
       const data = await client.ModifyAlarm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeShippers", async function () {
    try {
       const data = await client.DescribeShippers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyKafkaConsumerGroupOffset", async function () {
    try {
       const data = await client.ModifyKafkaConsumerGroupOffset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyConsoleSharing", async function () {
    try {
       const data = await client.ModifyConsoleSharing({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateAgentApplication", async function () {
    try {
       const data = await client.CreateAgentApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMetricSubscribes", async function () {
    try {
       const data = await client.DescribeMetricSubscribes({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyAgentApplication", async function () {
    try {
       const data = await client.ModifyAgentApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.GetMetricLabelValues", async function () {
    try {
       const data = await client.GetMetricLabelValues({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyApiKeyStatus", async function () {
    try {
       const data = await client.ModifyApiKeyStatus({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsumers", async function () {
    try {
       const data = await client.DescribeConsumers({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteNetworkApplication", async function () {
    try {
       const data = await client.DeleteNetworkApplication({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAgentApplications", async function () {
    try {
       const data = await client.DescribeAgentApplications({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaConsumerGroupDetail", async function () {
    try {
       const data = await client.DescribeKafkaConsumerGroupDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeDashboards", async function () {
    try {
       const data = await client.DescribeDashboards({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteAlarmNotice", async function () {
    try {
       const data = await client.DeleteAlarmNotice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyCosRecharge", async function () {
    try {
       const data = await client.ModifyCosRecharge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeRemoteWriteTasks", async function () {
    try {
       const data = await client.DescribeRemoteWriteTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.UploadLog", async function () {
    try {
       const data = await client.UploadLog({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteTopic", async function () {
    try {
       const data = await client.DeleteTopic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyLogset", async function () {
    try {
       const data = await client.ModifyLogset({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateNoticeContent", async function () {
    try {
       const data = await client.CreateNoticeContent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMachineGroupConfigs", async function () {
    try {
       const data = await client.DescribeMachineGroupConfigs({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeResourceGraphEntityDependency", async function () {
    try {
       const data = await client.DescribeResourceGraphEntityDependency({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateConsole", async function () {
    try {
       const data = await client.CreateConsole({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DeleteAlarm", async function () {
    try {
       const data = await client.DeleteAlarm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifySearchView", async function () {
    try {
       const data = await client.ModifySearchView({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeLogContext", async function () {
    try {
       const data = await client.DescribeLogContext({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeConsumer", async function () {
    try {
       const data = await client.DescribeConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateMetricConfig", async function () {
    try {
       const data = await client.CreateMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeAlarmShields", async function () {
    try {
       const data = await client.DescribeAlarmShields({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeNoticeContents", async function () {
    try {
       const data = await client.DescribeNoticeContents({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeCLSDeliverTasks", async function () {
    try {
       const data = await client.DescribeCLSDeliverTasks({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyMetricConfig", async function () {
    try {
       const data = await client.ModifyMetricConfig({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeMachines", async function () {
    try {
       const data = await client.DescribeMachines({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.RetryShipperTask", async function () {
    try {
       const data = await client.RetryShipperTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.DescribeKafkaConsumer", async function () {
    try {
       const data = await client.DescribeKafkaConsumer({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateAlarm", async function () {
    try {
       const data = await client.CreateAlarm({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateScheduledSql", async function () {
    try {
       const data = await client.CreateScheduledSql({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.ModifyRemoteWriteTask", async function () {
    try {
       const data = await client.ModifyRemoteWriteTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("cls.v20201016.CreateCLSDeliverTask", async function () {
    try {
       const data = await client.CreateCLSDeliverTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
