
const expect = require("chai").expect
const tencentcloud = require("../../tencentcloud-sdk-nodejs")
const client = new tencentcloud.ocr.v20181119.Client({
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
describe("ocr.v20181119.test.js", function () {

it("ocr.v20181119.QuestionOCR", async function () {
    try {
       const data = await client.QuestionOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.TextDetect", async function () {
    try {
       const data = await client.TextDetect({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.QrcodeOCR", async function () {
    try {
       const data = await client.QrcodeOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GeneralAccurateOCR", async function () {
    try {
       const data = await client.GeneralAccurateOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeEncryptedIDCardOCR", async function () {
    try {
       const data = await client.RecognizeEncryptedIDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeStoreName", async function () {
    try {
       const data = await client.RecognizeStoreName({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MLIDPassportOCR", async function () {
    try {
       const data = await client.MLIDPassportOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SubmitMarkEssayAgentJob", async function () {
    try {
       const data = await client.SubmitMarkEssayAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.AuditMaterialAgent", async function () {
    try {
       const data = await client.AuditMaterialAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.TrainTicketOCR", async function () {
    try {
       const data = await client.TrainTicketOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeValidIDCardOCR", async function () {
    try {
       const data = await client.RecognizeValidIDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VerifyScenePhoto", async function () {
    try {
       const data = await client.VerifyScenePhoto({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.HKIDCardOCR", async function () {
    try {
       const data = await client.HKIDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.PermitOCR", async function () {
    try {
       const data = await client.PermitOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.EnglishOCR", async function () {
    try {
       const data = await client.EnglishOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SmartStructuralOCR", async function () {
    try {
       const data = await client.SmartStructuralOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SubmitQuestionSplitJob", async function () {
    try {
       const data = await client.SubmitQuestionSplitJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ClassifyStoreName", async function () {
    try {
       const data = await client.ClassifyStoreName({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DescribeExtractDocAgentJob", async function () {
    try {
       const data = await client.DescribeExtractDocAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SubmitQuestionMarkAgentJob", async function () {
    try {
       const data = await client.SubmitQuestionMarkAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RideHailingDriverLicenseOCR", async function () {
    try {
       const data = await client.RideHailingDriverLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MainlandPermitOCR", async function () {
    try {
       const data = await client.MainlandPermitOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.CropEnhanceImageOCR", async function () {
    try {
       const data = await client.CropEnhanceImageOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeThaiIDCardOCR", async function () {
    try {
       const data = await client.RecognizeThaiIDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeGeneralInvoice", async function () {
    try {
       const data = await client.RecognizeGeneralInvoice({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VatInvoiceVerifyNew", async function () {
    try {
       const data = await client.VatInvoiceVerifyNew({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ChatMultimodalOCR", async function () {
    try {
       const data = await client.ChatMultimodalOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GenerateVLEmbedding", async function () {
    try {
       const data = await client.GenerateVLEmbedding({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VinOCR", async function () {
    try {
       const data = await client.VinOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VehicleLicenseOCR", async function () {
    try {
       const data = await client.VehicleLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.BizLicenseOCR", async function () {
    try {
       const data = await client.BizLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.QuestionAnswerAgent", async function () {
    try {
       const data = await client.QuestionAnswerAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeGeneralCardWarn", async function () {
    try {
       const data = await client.RecognizeGeneralCardWarn({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GeneralBasicOCR", async function () {
    try {
       const data = await client.GeneralBasicOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MixedInvoiceOCR", async function () {
    try {
       const data = await client.MixedInvoiceOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.TableOCR", async function () {
    try {
       const data = await client.TableOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ArithmeticOCR", async function () {
    try {
       const data = await client.ArithmeticOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.EstateCertOCR", async function () {
    try {
       const data = await client.EstateCertOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.BankCardOCR", async function () {
    try {
       const data = await client.BankCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.EraseHandwrittenImageOCR", async function () {
    try {
       const data = await client.EraseHandwrittenImageOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.LicensePlateOCR", async function () {
    try {
       const data = await client.LicensePlateOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GetOCRToken", async function () {
    try {
       const data = await client.GetOCRToken({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SubmitMultimodalDocParseJob", async function () {
    try {
       const data = await client.SubmitMultimodalDocParseJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DescribeMultimodalDocParseJob", async function () {
    try {
       const data = await client.DescribeMultimodalDocParseJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeAgent", async function () {
    try {
       const data = await client.RecognizeAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.EnterpriseLicenseOCR", async function () {
    try {
       const data = await client.EnterpriseLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.BusinessCardOCR", async function () {
    try {
       const data = await client.BusinessCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.IDCardOCR", async function () {
    try {
       const data = await client.IDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeTableAccurateOCR", async function () {
    try {
       const data = await client.RecognizeTableAccurateOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MixedInvoiceDetect", async function () {
    try {
       const data = await client.MixedInvoiceDetect({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DescribeQuestionMarkAgentJob", async function () {
    try {
       const data = await client.DescribeQuestionMarkAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GeneralHandwritingOCR", async function () {
    try {
       const data = await client.GeneralHandwritingOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ExtractDocBasic", async function () {
    try {
       const data = await client.ExtractDocBasic({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GenerateTextEmbedding", async function () {
    try {
       const data = await client.GenerateTextEmbedding({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GetOCRResult", async function () {
    try {
       const data = await client.GetOCRResult({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeTableOCR", async function () {
    try {
       const data = await client.RecognizeTableOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ExtractDocAgent", async function () {
    try {
       const data = await client.ExtractDocAgent({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.WaybillOCR", async function () {
    try {
       const data = await client.WaybillOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.HandwritingEssayOCR", async function () {
    try {
       const data = await client.HandwritingEssayOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DescribeMarkEssayAgentJob", async function () {
    try {
       const data = await client.DescribeMarkEssayAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ClassifyDetectOCR", async function () {
    try {
       const data = await client.ClassifyDetectOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeFormulaOCR", async function () {
    try {
       const data = await client.RecognizeFormulaOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SealOCR", async function () {
    try {
       const data = await client.SealOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MultimodalDocParse", async function () {
    try {
       const data = await client.MultimodalDocParse({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.BankSlipOCR", async function () {
    try {
       const data = await client.BankSlipOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VerifyGeneralCardWarn", async function () {
    try {
       const data = await client.VerifyGeneralCardWarn({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ResidenceBookletOCR", async function () {
    try {
       const data = await client.ResidenceBookletOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.QuestionSplitLayoutOCR", async function () {
    try {
       const data = await client.QuestionSplitLayoutOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.SubmitExtractDocAgentJob", async function () {
    try {
       const data = await client.SubmitExtractDocAgentJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VerifyOfdVatInvoiceOCR", async function () {
    try {
       const data = await client.VerifyOfdVatInvoiceOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DriverLicenseOCR", async function () {
    try {
       const data = await client.DriverLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VerifyBizLicenseEnterprise3", async function () {
    try {
       const data = await client.VerifyBizLicenseEnterprise3({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VerifyBizLicenseEnterprise4", async function () {
    try {
       const data = await client.VerifyBizLicenseEnterprise4({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ImageEnhancement", async function () {
    try {
       const data = await client.ImageEnhancement({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.QuestionSplitOCR", async function () {
    try {
       const data = await client.QuestionSplitOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.QueryEnterpriseBasicInfo", async function () {
    try {
       const data = await client.QueryEnterpriseBasicInfo({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.MLIDCardOCR", async function () {
    try {
       const data = await client.MLIDCardOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RecognizeMedicalInvoiceOCR", async function () {
    try {
       const data = await client.RecognizeMedicalInvoiceOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GeneralFastOCR", async function () {
    try {
       const data = await client.GeneralFastOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RunRerank", async function () {
    try {
       const data = await client.RunRerank({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VatInvoiceOCR", async function () {
    try {
       const data = await client.VatInvoiceOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.DescribeQuestionSplitJob", async function () {
    try {
       const data = await client.DescribeQuestionSplitJob({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.ExtractDocMulti", async function () {
    try {
       const data = await client.ExtractDocMulti({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.GeneralEfficientOCR", async function () {
    try {
       const data = await client.GeneralEfficientOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.AdvertiseOCR", async function () {
    try {
       const data = await client.AdvertiseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.VehicleRegCertOCR", async function () {
    try {
       const data = await client.VehicleRegCertOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.CarInvoiceOCR", async function () {
    try {
       const data = await client.CarInvoiceOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.PassportOCR", async function () {
    try {
       const data = await client.PassportOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

it("ocr.v20181119.RideHailingTransportLicenseOCR", async function () {
    try {
       const data = await client.RideHailingTransportLicenseOCR({})
       expect(data).to.be.ok
    } catch(error) {
      expect(error.requestId).to.be.ok
      expect(error.code).to.be.ok
    }
})

})
