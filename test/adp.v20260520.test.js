
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.adp.v20260520.Client({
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
describe("adp.v20260520.test.js", function () {

it("adp.v20260520.DeleteAppTrigger", async function () {
    try {
       const data = await client.DeleteAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSkillSummaryList", async function () {
    try {
       const data = await client.DescribeSkillSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSkillDetail", async function () {
    try {
       const data = await client.DescribeSkillDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppSummaryList", async function () {
    try {
       const data = await client.DescribeAppSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateChannel", async function () {
    try {
       const data = await client.CreateChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeletePromptTemplateLabel", async function () {
    try {
       const data = await client.DeletePromptTemplateLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyChannel", async function () {
    try {
       const data = await client.ModifyChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeModelList", async function () {
    try {
       const data = await client.DescribeModelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateRelease", async function () {
    try {
       const data = await client.CreateRelease({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeChannel", async function () {
    try {
       const data = await client.DescribeChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateAppTrigger", async function () {
    try {
       const data = await client.CreateAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeMsgRecordList", async function () {
    try {
       const data = await client.DescribeMsgRecordList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeResourceSummary", async function () {
    try {
       const data = await client.DescribeResourceSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.SaveWorkflowDebugContext", async function () {
    try {
       const data = await client.SaveWorkflowDebugContext({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeKBSummaryList", async function () {
    try {
       const data = await client.DescribeKBSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyAgent", async function () {
    try {
       const data = await client.ModifyAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeWorkflowRunSummaryList", async function () {
    try {
       const data = await client.DescribeWorkflowRunSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateSSEToken", async function () {
    try {
       const data = await client.CreateSSEToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteMsgRecordCategory", async function () {
    try {
       const data = await client.DeleteMsgRecordCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ResetConversation", async function () {
    try {
       const data = await client.ResetConversation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateVariable", async function () {
    try {
       const data = await client.CreateVariable({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePluginSummaryList", async function () {
    try {
       const data = await client.DescribePluginSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeMetricOverviewList", async function () {
    try {
       const data = await client.DescribeMetricOverviewList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePromptTemplate", async function () {
    try {
       const data = await client.DescribePromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConversationList", async function () {
    try {
       const data = await client.DescribeConversationList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifySpace", async function () {
    try {
       const data = await client.ModifySpace({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateSkillShare", async function () {
    try {
       const data = await client.CreateSkillShare({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.FavoriteSkill", async function () {
    try {
       const data = await client.FavoriteSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeApp", async function () {
    try {
       const data = await client.DescribeApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifySkill", async function () {
    try {
       const data = await client.ModifySkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreatePromptTemplate", async function () {
    try {
       const data = await client.CreatePromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.PauseAppTrigger", async function () {
    try {
       const data = await client.PauseAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ReadMCPResource", async function () {
    try {
       const data = await client.ReadMCPResource({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.RollbackRelease", async function () {
    try {
       const data = await client.RollbackRelease({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.SaveWorkflowToolNodeOutput", async function () {
    try {
       const data = await client.SaveWorkflowToolNodeOutput({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyMessageRecordFeedback", async function () {
    try {
       const data = await client.ModifyMessageRecordFeedback({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAgentSummaryList", async function () {
    try {
       const data = await client.DescribeAgentSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyConversation", async function () {
    try {
       const data = await client.ModifyConversation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyConflictQA", async function () {
    try {
       const data = await client.ModifyConflictQA({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppTriggerInstance", async function () {
    try {
       const data = await client.DescribeAppTriggerInstance({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeDoc", async function () {
    try {
       const data = await client.DescribeDoc({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.UnfavoriteSkill", async function () {
    try {
       const data = await client.UnfavoriteSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CheckLabel", async function () {
    try {
       const data = await client.CheckLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeResourceUsageList", async function () {
    try {
       const data = await client.DescribeResourceUsageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyMsgRecordCategory", async function () {
    try {
       const data = await client.ModifyMsgRecordCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeVariable", async function () {
    try {
       const data = await client.DescribeVariable({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConsumptionDetailList", async function () {
    try {
       const data = await client.DescribeConsumptionDetailList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteChannel", async function () {
    try {
       const data = await client.DeleteChannel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeKB", async function () {
    try {
       const data = await client.DescribeKB({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.UnfavoritePlugin", async function () {
    try {
       const data = await client.UnfavoritePlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAgentDetail", async function () {
    try {
       const data = await client.DescribeAgentDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteApp", async function () {
    try {
       const data = await client.DeleteApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeReleaseSummary", async function () {
    try {
       const data = await client.DescribeReleaseSummary({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ResumeAppTrigger", async function () {
    try {
       const data = await client.ResumeAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CopyApp", async function () {
    try {
       const data = await client.CopyApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ImportDocList", async function () {
    try {
       const data = await client.ImportDocList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteSkillShare", async function () {
    try {
       const data = await client.DeleteSkillShare({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CopyAgentFromApp", async function () {
    try {
       const data = await client.CopyAgentFromApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAgentReleasePreviewList", async function () {
    try {
       const data = await client.DescribeAgentReleasePreviewList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateSpace", async function () {
    try {
       const data = await client.CreateSpace({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateKB", async function () {
    try {
       const data = await client.CreateKB({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateSkill", async function () {
    try {
       const data = await client.CreateSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateSimilarQuestion", async function () {
    try {
       const data = await client.CreateSimilarQuestion({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeChannelList", async function () {
    try {
       const data = await client.DescribeChannelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateWebSocketToken", async function () {
    try {
       const data = await client.CreateWebSocketToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CallMCPTool", async function () {
    try {
       const data = await client.CallMCPTool({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSpaceList", async function () {
    try {
       const data = await client.DescribeSpaceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ResumeWorkflowRun", async function () {
    try {
       const data = await client.ResumeWorkflowRun({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteSkill", async function () {
    try {
       const data = await client.DeleteSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateApp", async function () {
    try {
       const data = await client.CreateApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.StopWorkflowRunList", async function () {
    try {
       const data = await client.StopWorkflowRunList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyDoc", async function () {
    try {
       const data = await client.ModifyDoc({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateQAGenerationTask", async function () {
    try {
       const data = await client.CreateQAGenerationTask({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreatePlugin", async function () {
    try {
       const data = await client.CreatePlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteAgent", async function () {
    try {
       const data = await client.DeleteAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteLabelList", async function () {
    try {
       const data = await client.DeleteLabelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyCategory", async function () {
    try {
       const data = await client.ModifyCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateLabel", async function () {
    try {
       const data = await client.CreateLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteSpace", async function () {
    try {
       const data = await client.DeleteSpace({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeDocSummaryList", async function () {
    try {
       const data = await client.DescribeDocSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeCategoryList", async function () {
    try {
       const data = await client.DescribeCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.FavoritePlugin", async function () {
    try {
       const data = await client.FavoritePlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyKB", async function () {
    try {
       const data = await client.ModifyKB({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAuditLogList", async function () {
    try {
       const data = await client.DescribeAuditLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateWorkflowRun", async function () {
    try {
       const data = await client.CreateWorkflowRun({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePromptTemplateCategoryList", async function () {
    try {
       const data = await client.DescribePromptTemplateCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreatePromptTemplateLabel", async function () {
    try {
       const data = await client.CreatePromptTemplateLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteDocList", async function () {
    try {
       const data = await client.DeleteDocList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAuditLogMeta", async function () {
    try {
       const data = await client.DescribeAuditLogMeta({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeReleaseList", async function () {
    try {
       const data = await client.DescribeReleaseList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.RunAppTriggerNow", async function () {
    try {
       const data = await client.RunAppTriggerNow({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeQASummaryList", async function () {
    try {
       const data = await client.DescribeQASummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeletePromptTemplate", async function () {
    try {
       const data = await client.DeletePromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateAgent", async function () {
    try {
       const data = await client.CreateAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyLabel", async function () {
    try {
       const data = await client.ModifyLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyQAList", async function () {
    try {
       const data = await client.ModifyQAList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePromptTemplateLabelList", async function () {
    try {
       const data = await client.DescribePromptTemplateLabelList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateWorkspaceCredential", async function () {
    try {
       const data = await client.CreateWorkspaceCredential({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConflictQASummaryList", async function () {
    try {
       const data = await client.DescribeConflictQASummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppTrigger", async function () {
    try {
       const data = await client.DescribeAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeQA", async function () {
    try {
       const data = await client.DescribeQA({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePlugin", async function () {
    try {
       const data = await client.DescribePlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeLabel", async function () {
    try {
       const data = await client.DescribeLabel({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.SearchKnowledge", async function () {
    try {
       const data = await client.SearchKnowledge({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeUsageDetailList", async function () {
    try {
       const data = await client.DescribeUsageDetailList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConcurrencyLimitDetailList", async function () {
    try {
       const data = await client.DescribeConcurrencyLimitDetailList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAccountList", async function () {
    try {
       const data = await client.DescribeAccountList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeNodeBatchRun", async function () {
    try {
       const data = await client.DescribeNodeBatchRun({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteCategory", async function () {
    try {
       const data = await client.DeleteCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyPromptTemplate", async function () {
    try {
       const data = await client.ModifyPromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.RetryRelease", async function () {
    try {
       const data = await client.RetryRelease({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyAppTrigger", async function () {
    try {
       const data = await client.ModifyAppTrigger({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyQA", async function () {
    try {
       const data = await client.ModifyQA({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSystemVariableList", async function () {
    try {
       const data = await client.DescribeSystemVariableList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeNodeRunDetail", async function () {
    try {
       const data = await client.DescribeNodeRunDetail({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConversation", async function () {
    try {
       const data = await client.DescribeConversation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateMsgRecordCategory", async function () {
    try {
       const data = await client.CreateMsgRecordCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSkillReferenceList", async function () {
    try {
       const data = await client.DescribeSkillReferenceList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ReleaseSkill", async function () {
    try {
       const data = await client.ReleaseSkill({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyPlugin", async function () {
    try {
       const data = await client.ModifyPlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppStatisticsOverview", async function () {
    try {
       const data = await client.DescribeAppStatisticsOverview({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ExportQA", async function () {
    try {
       const data = await client.ExportQA({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyApp", async function () {
    try {
       const data = await client.ModifyApp({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppTriggerSummaryList", async function () {
    try {
       const data = await client.DescribeAppTriggerSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.FavoritePromptTemplate", async function () {
    try {
       const data = await client.FavoritePromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConflictQA", async function () {
    try {
       const data = await client.DescribeConflictQA({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateQAList", async function () {
    try {
       const data = await client.CreateQAList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeAppTriggerRunLogList", async function () {
    try {
       const data = await client.DescribeAppTriggerRunLogList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeWorkflowRun", async function () {
    try {
       const data = await client.DescribeWorkflowRun({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateConversation", async function () {
    try {
       const data = await client.CreateConversation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.CreateCategory", async function () {
    try {
       const data = await client.CreateCategory({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeletePlugin", async function () {
    try {
       const data = await client.DeletePlugin({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteQAList", async function () {
    try {
       const data = await client.DeleteQAList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeMsgRecordCategoryList", async function () {
    try {
       const data = await client.DescribeMsgRecordCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteVariable", async function () {
    try {
       const data = await client.DeleteVariable({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeLabelSummaryList", async function () {
    try {
       const data = await client.DescribeLabelSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteKB", async function () {
    try {
       const data = await client.DeleteKB({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeVariableList", async function () {
    try {
       const data = await client.DescribeVariableList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyVariable", async function () {
    try {
       const data = await client.ModifyVariable({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribePromptTemplateSummaryList", async function () {
    try {
       const data = await client.DescribePromptTemplateSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.ModifyDocList", async function () {
    try {
       const data = await client.ModifyDocList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeUsageSummaryList", async function () {
    try {
       const data = await client.DescribeUsageSummaryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.UnfavoritePromptTemplate", async function () {
    try {
       const data = await client.UnfavoritePromptTemplate({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeConversationMessageList", async function () {
    try {
       const data = await client.DescribeConversationMessageList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeSkillCategoryList", async function () {
    try {
       const data = await client.DescribeSkillCategoryList({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DescribeLatestRelease", async function () {
    try {
       const data = await client.DescribeLatestRelease({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("adp.v20260520.DeleteConversation", async function () {
    try {
       const data = await client.DeleteConversation({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
